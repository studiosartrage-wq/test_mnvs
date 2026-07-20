import { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import SaffronHeader from '../components/SaffronHeader';
import StepIndicator from '../components/StepIndicator';
import FormButton from '../components/FormButton';
import { usePhoto } from '../PhotoContext';
import { useLanguage } from '../LanguageContext';

export default function RegStepPhoto() {
  const { photo, setPhoto } = usePhoto();
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 400, height: 400 },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.play();
      }
      setStream(mediaStream);
      setCameraActive(true);
    } catch {
      alert('Camera access denied. Please allow camera permissions or upload from gallery.');
    }
  }, []);

  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = 400;
    canvas.height = 400;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw video frame centered/cropped to square
    const video = videoRef.current;
    const size = Math.min(video.videoWidth, video.videoHeight);
    const sx = (video.videoWidth - size) / 2;
    const sy = (video.videoHeight - size) / 2;
    ctx.drawImage(video, sx, sy, size, size, 0, 0, 400, 400);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    setPhoto(dataUrl);

    // Stop camera
    stream?.getTracks().forEach((t) => t.stop());
    setCameraActive(false);
    setStream(null);
  }, [stream, setPhoto]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setPhoto(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const resetPhoto = () => {
    setPhoto(null);
    setCameraActive(false);
    stream?.getTracks().forEach((t) => t.stop());
    setStream(null);
  };

  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
    >
      <SaffronHeader compact subtitle={t('nav.stepPhoto') || 'Photo Upload'} />
      <StepIndicator currentStep={4} />

      <div className="page__content">
        <h2 className="page__title">{t('stepPhoto.title') || 'Upload Your Photo'}</h2>
        <p className="page__subtitle" style={{ color: 'var(--grey-500)', marginBottom: 24 }}>
          {t('stepPhoto.sub') || 'This photo will appear on your digital membership ID card'}
        </p>

        {/* Photo Preview Area */}
        <div className="photo-upload__preview-area">
          {photo ? (
            <motion.div
              className="photo-upload__captured"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <div className="photo-upload__ring">
                <img src={photo} alt="Your photo" className="photo-upload__img" />
              </div>
              <button className="photo-upload__retake" onClick={resetPhoto}>
                ↻ {t('stepPhoto.retake') || 'Retake / Change Photo'}
              </button>
            </motion.div>
          ) : cameraActive ? (
            <div className="photo-upload__camera-area">
              <div className="photo-upload__ring">
                <video
                  ref={videoRef}
                  className="photo-upload__video"
                  autoPlay
                  muted
                  playsInline
                />
              </div>
              <motion.button
                className="photo-upload__capture-btn"
                onClick={capturePhoto}
                whileTap={{ scale: 0.9 }}
              >
                📸 {t('stepPhoto.capture') || 'Capture'}
              </motion.button>
            </div>
          ) : (
            <div className="photo-upload__placeholder">
              <div className="photo-upload__ring photo-upload__ring--empty">
                <div className="photo-upload__avatar-placeholder">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#bbb" strokeWidth="1.5" strokeLinecap="round">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M20 21a8 8 0 0 0-16 0" />
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Upload Options */}
        {!photo && !cameraActive && (
          <div className="photo-upload__options">
            <motion.button
              className="photo-upload__option-btn photo-upload__option-btn--camera"
              onClick={startCamera}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="photo-upload__option-icon">📷</span>
              <span className="photo-upload__option-text">
                <strong>{t('stepPhoto.takePhoto') || 'Take Photo'}</strong>
                <small>{t('stepPhoto.takeSub') || 'Use your camera for a live selfie'}</small>
              </span>
            </motion.button>

            <motion.button
              className="photo-upload__option-btn photo-upload__option-btn--gallery"
              onClick={() => fileInputRef.current?.click()}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="photo-upload__option-icon">🖼️</span>
              <span className="photo-upload__option-text">
                <strong>{t('stepPhoto.upload') || 'Upload from Gallery'}</strong>
                <small>{t('stepPhoto.uploadSub') || 'Select an existing photo from your device'}</small>
              </span>
            </motion.button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleFileUpload}
            />
          </div>
        )}

        {/* Guidelines */}
        <div className="photo-upload__guidelines">
          <h4>{t('stepPhoto.guidelines') || 'Photo Guidelines'}</h4>
          <ul>
            <li>✅ {t('stepPhoto.g1') || 'Clear face visible, well-lit'}</li>
            <li>✅ {t('stepPhoto.g2') || 'Plain background preferred'}</li>
            <li>✅ {t('stepPhoto.g3') || 'Passport-style or selfie works'}</li>
            <li>❌ {t('stepPhoto.g4') || 'No sunglasses, hats, or group photos'}</li>
          </ul>
        </div>

        <canvas ref={canvasRef} style={{ display: 'none' }} />

        <FormButton
          backPath="/register/step-3"
          nextPath="/register/step-4"
          nextLabel={t('form.continue') || 'Continue'}
        />
      </div>
    </motion.div>
  );
}
