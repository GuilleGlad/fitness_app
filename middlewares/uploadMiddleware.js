const multer = require('multer');
const path = require('path');

const ALLOWED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.gif', '.webp']);
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp'
]);

const imageFileFilter = (req, file, cb) => {
  const extension = path.extname(file.originalname).toLowerCase();

  if (!ALLOWED_EXTENSIONS.has(extension) || !ALLOWED_MIME_TYPES.has(file.mimetype)) {
    const error = new Error('Solo se permiten archivos de imagen (JPG, JPEG, PNG, GIF o WEBP)');
    error.status = 400;
    error.code = 'INVALID_IMAGE_TYPE';
    return cb(error, false);
  }

  cb(null, true);
};

const createImageUpload = ({ destination = 'uploads/', prefix = 'image', fileSizeLimit = 5 * 1024 * 1024 } = {}) => {
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, destination);
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      const extension = path.extname(file.originalname).toLowerCase();
      cb(null, `${prefix}-${uniqueSuffix}${extension}`);
    }
  });

  return multer({
    storage,
    fileFilter: imageFileFilter,
    limits: { fileSize: fileSizeLimit }
  });
};

const profileUpload = createImageUpload({ destination: 'uploads/', prefix: 'profile' });

module.exports = profileUpload;
module.exports.createImageUpload = createImageUpload;