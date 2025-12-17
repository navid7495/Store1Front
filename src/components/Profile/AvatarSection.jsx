import { useState, useRef } from 'react';
import { Camera, Upload, Trash2, User, CheckCircle } from 'lucide-react';
import Button from '../UI/Button';

const AvatarSection = ({ user, onUpdateProfile, showMessage }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      showMessage('error', 'لطفاً فایل تصویری انتخاب کنید');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      showMessage('error', 'حجم فایل نباید بیشتر از ۵ مگابایت باشد');
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewUrl(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = async () => {
    const file = fileInputRef.current?.files[0];
    if (!file) {
      showMessage('error', 'لطفاً ابتدا فایلی انتخاب کنید');
      return;
    }

    setIsUploading(true);
    
    try {
      // Simulate upload process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In real app, upload to server and get URL
      const avatarUrl = previewUrl;
      
      await onUpdateProfile({ avatar: avatarUrl });
      showMessage('success', 'عکس پروفایل با موفقیت بروزرسانی شد');
      
      // Clear preview after successful upload
      setPreviewUrl(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      showMessage('error', 'خطا در آپلود عکس. لطفاً مجدداً تلاش کنید');
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveAvatar = async () => {
    setIsUploading(true);
    
    try {
      await onUpdateProfile({ avatar: null });
      showMessage('success', 'عکس پروفایل حذف شد');
    } catch (error) {
      showMessage('error', 'خطا در حذف عکس');
    } finally {
      setIsUploading(false);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          عکس پروفایل
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          عکس پروفایل خود را آپلود کنید یا تغییر دهید
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Current Avatar */}
        <div className="flex-shrink-0">
          <div className="relative group">
            <div className="w-48 h-48 rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-700 border-4 border-white dark:border-gray-600 shadow-navid-lg">
              {user?.profile?.avatar || previewUrl ? (
                <img
                  src={previewUrl || user.profile.avatar}
                  alt="پروفایل"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-navid-blue to-navid-indigo">
                  <User className="w-24 h-24 text-white" />
                </div>
              )}
            </div>
            
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-black bg-opacity-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <button
                onClick={triggerFileSelect}
                className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center space-x-2 rtl:space-x-reverse"
              >
                <Camera className="w-4 h-4" />
                <span>تغییر عکس</span>
              </button>
            </div>
          </div>
        </div>

        {/* Upload Controls */}
        <div className="flex-1 space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              آپلود عکس جدید
            </h3>
            
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-6 text-center hover:border-navid-blue dark:hover:border-navid-blue transition-colors">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
              
              <div className="space-y-4">
                <div className="mx-auto w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                  <Upload className="w-8 h-8 text-gray-400" />
                </div>
                
                <div>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    فایل تصویری خود را انتخاب کنید
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">
                    PNG، JPG یا GIF تا ۵ مگابایت
                  </p>
                </div>
                
                <Button
                  onClick={triggerFileSelect}
                  variant="outline"
                  className="mx-auto"
                >
                  انتخاب فایل
                </Button>
              </div>
            </div>
          </div>

          {/* Preview */}
          {previewUrl && (
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                پیش‌نمایش
              </h4>
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <img
                  src={previewUrl}
                  alt="پیش‌نمایش"
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    آماده آپلود
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={handleUpload}
              loading={isUploading}
              disabled={!previewUrl}
              className="flex-1"
            >
              <CheckCircle className="w-4 h-4 ml-2" />
              ذخیره عکس
            </Button>
            
            {user?.profile?.avatar && (
              <Button
                onClick={handleRemoveAvatar}
                loading={isUploading}
                variant="danger"
                className="flex-1"
              >
                <Trash2 className="w-4 h-4 ml-2" />
                حذف عکس
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
        <h4 className="font-medium text-blue-900 dark:text-blue-200 mb-2">
          نکات مهم:
        </h4>
        <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
          <li>• از عکس با کیفیت و واضح استفاده کنید</li>
          <li>• ترجیحاً از عکس مربعی استفاده کنید</li>
          <li>• از عکس‌های مناسب و حرفه‌ای استفاده کنید</li>
          <li>• حداکثر حجم فایل ۵ مگابایت است</li>
        </ul>
      </div>
    </div>
  );
};

export default AvatarSection;