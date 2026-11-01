from app.locale_data import LOCALES, OFFENCE_TEXT, PAGE, UI

DEFAULT_LOCALE = "en"
_CODES = {code for code, _ in LOCALES}


def pick_locale(value: str | None) -> str:
    return value if value in _CODES else DEFAULT_LOCALE


def strings(locale: str) -> dict:
    return UI[locale]


def page_strings(locale: str) -> dict:
    return PAGE[locale]


def localize(offence: dict, locale: str) -> dict:
    text = OFFENCE_TEXT.get(offence["id"], {}).get(locale)
    if locale == DEFAULT_LOCALE or not text:
        return offence
    return {**offence, **text}
