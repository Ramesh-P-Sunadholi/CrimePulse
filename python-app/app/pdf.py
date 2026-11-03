from io import BytesIO

from pypdf import PdfReader

MAX_PDF_BYTES = 10 * 1024 * 1024
MAX_PDF_TEXT_CHARS = 20000


def is_pdf(data: bytes) -> bool:
    return data[:5] == b"%PDF-"


def read_pdf_text(data: bytes) -> str:
    reader = PdfReader(BytesIO(data))
    text = "\n".join((page.extract_text() or "") for page in reader.pages)
    return text[:MAX_PDF_TEXT_CHARS]
