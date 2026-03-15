function normalizeAssetPath(value) {
  if (!value) {
    return "";
  }

  if (/^https?:\/\//i.test(value)) {
    try {
      const parsedUrl = new URL(value);
      return parsedUrl.pathname.replace(/\\/g, "/");
    } catch (error) {
      return value;
    }
  }

  const normalizedValue = value.replace(/\\/g, "/").replace(/^\.\//, "");
  return normalizedValue.startsWith("/") ? normalizedValue : `/${normalizedValue}`;
}

function serializeDocument(document, imageFields = []) {
  const plainDocument = typeof document.toObject === "function" ? document.toObject() : { ...document };

  imageFields.forEach((fieldName) => {
    if (plainDocument[fieldName]) {
      plainDocument[fieldName] = normalizeAssetPath(plainDocument[fieldName]);
    }
  });

  return plainDocument;
}

module.exports = {
  normalizeAssetPath,
  serializeDocument
};

