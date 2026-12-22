#!/usr/bin/env python3
"""Включва и изключва режима „сайтът се обновява“.

    python3 tools/maintenance.py on     # посетителите виждат бланкетна страница
    python3 tools/maintenance.py off    # сайтът се връща
    python3 tools/maintenance.py        # показва какво е сега

При „on“ на всеки адрес се пише кратка страница, че сайтът се обновява, а
истинският сайт се сглобява в папка, която не е свързана отникъде и която
robots.txt забранява на търсачките. Служебният вход си остава на бланкетната
страница, защото той живее на поддомейн и не минава през този сайт.

Скриптът сам пуска build.py. Ако папката е git хранилище и е подадено --push,
прави и commit, и push.

Switches the "site is being updated" mode on and off. With "on" every address
gets a short notice page while the real site is built into a folder nothing
links to and robots.txt keeps search engines out. The staff login stays
reachable from the notice page, because it lives on a subdomain of its own.
"""
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = os.path.join(HERE, "build.py")
FLAG = re.compile(r"^MAINTENANCE = (True|False)$", re.M)


def read_flag(text):
    m = FLAG.search(text)
    if not m:
        sys.exit("В build.py няма ред MAINTENANCE = True/False.")
    return m.group(1) == "True"


def main():
    with open(BUILD, encoding="utf-8") as fh:
        text = fh.read()
    now = read_flag(text)

    args = [a for a in sys.argv[1:] if not a.startswith("-")]
    push = "--push" in sys.argv[1:]

    if not args:
        print("Режимът „сайтът се обновява“ е %s." % ("ВКЛЮЧЕН" if now else "изключен"))
        print("Включване: python3 tools/maintenance.py on")
        print("Изключване: python3 tools/maintenance.py off")
        return

    want = args[0].lower()
    if want not in ("on", "off"):
        sys.exit("Пишете „on“ или „off“.")
    want_on = want == "on"

    if want_on == now:
        print("Режимът вече е %s. Нищо не се променя." % ("включен" if now else "изключен"))
        return

    text = FLAG.sub("MAINTENANCE = %s" % ("True" if want_on else "False"), text, count=1)
    with open(BUILD, "w", encoding="utf-8") as fh:
        fh.write(text)

    # Папката за преглед се чисти при изключване, за да не остане стар сайт в нея.
    # The preview folder is cleared when switching off, so no stale copy stays behind.
    prev = re.search(r'^PREVIEW_DIR = "([^"]+)"$', text, re.M)
    folder = os.path.join(HERE, prev.group(1)) if prev else None
    if not want_on and folder and os.path.isdir(folder):
        for name in os.listdir(folder):
            os.remove(os.path.join(folder, name))
        os.rmdir(folder)
        print("  Папката за преглед е изтрита.")

    print("Сглобяване …")
    subprocess.check_call([sys.executable, "build.py"], cwd=HERE)

    if push:
        msg = ("Сайтът се обновява: бланкетна страница на всеки адрес"
               if want_on else "Сайтът се връща в нормален режим")
        subprocess.check_call(["git", "add", "-A"], cwd=HERE)
        subprocess.check_call(["git", "commit", "-m", msg], cwd=HERE)
        subprocess.check_call(["git", "push"], cwd=HERE)
        print("Качено в GitHub. Страницата се сменя до минута-две.")
    else:
        print("Готово. Сега направете commit и push, за да влезе в сила.")


if __name__ == "__main__":
    main()
