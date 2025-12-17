import { useState } from 'react';
import { Share2, Plus, Edit3, Trash2, ExternalLink, Instagram, Facebook, Twitter, Linkedin, Youtube, Github } from 'lucide-react';
import Button from '../UI/Button';

const SocialSection = ({ user, onUpdateProfile, showMessage }) => {
  const [socialLinks, setSocialLinks] = useState([
    { id: 1, platform: 'instagram', username: user?.profile?.social?.instagram || '', url: '' },
    { id: 2, platform: 'twitter', username: user?.profile?.social?.twitter || '', url: '' },
    { id: 3, platform: 'linkedin', username: user?.profile?.social?.linkedin || '', url: '' },
    { id: 4, platform: 'youtube', username: user?.profile?.social?.youtube || '', url: '' },
    { id: 5, platform: 'github', username: user?.profile?.social?.github || '', url: '' },
  ]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newPlatform, setNewPlatform] = useState('');

  const socialPlatforms = [
    { id: 'instagram', name: 'اینستاگرام', icon: Instagram, color: 'bg-gradient-to-r from-purple-500 to-pink-500', placeholder: '@username' },
    { id: 'facebook', name: 'فیسبوک', icon: Facebook, color: 'bg-blue-600', placeholder: 'facebook.com/username' },
    { id: 'twitter', name: 'توییتر', icon: Twitter, color: 'bg-sky-500', placeholder: '@username' },
    { id: 'linkedin', name: 'لینکدین', icon: Linkedin, color: 'bg-blue-700', placeholder: 'linkedin.com/in/username' },
    { id: 'youtube', name: 'یوتیوب', icon: Youtube, color: 'bg-red-600', placeholder: 'youtube.com/@channel' },
    { id: 'github', name: 'گیت‌هاب', icon: Github, color: 'bg-gray-800', placeholder: 'github.com/username' },
  ];

  const handleInputChange = (id, field, value) => {
    setSocialLinks(prev => prev.map(link => 
      link.id === id ? { ...link, [field]: value } : link
    ));
  };

  const handleSave = async () => {
    try {
      const socialData = {};
      socialLinks.forEach(link => {
        if (link.username) {
          socialData[link.platform] = link.username;
        }
      });
      
      await onUpdateProfile({ social: socialData });
      showMessage('success', 'شبکه‌های اجتماعی ذخیره شد');
    } catch (error) {
      showMessage('error', 'خطا در ذخیره شبکه‌های اجتماعی');
    }
  };

  const handleDelete = (id) => {
    setSocialLinks(prev => prev.map(link => 
      link.id === id ? { ...link, username: '', url: '' } : link
    ));
  };

  const addNewPlatform = () => {
    if (!newPlatform) return;
    
    const existingPlatform = socialLinks.find(link => link.platform === newPlatform);
    if (existingPlatform) {
      showMessage('error', 'این شبکه اجتماعی قبلاً اضافه شده است');
      return;
    }

    const platform = socialPlatforms.find(p => p.id === newPlatform);
    const newId = Math.max(...socialLinks.map(l => l.id)) + 1;
    
    setSocialLinks(prev => [...prev, {
      id: newId,
      platform: newPlatform,
      username: '',
      url: ''
    }]);
    
    setNewPlatform('');
    setIsAdding(false);
  };

  const getPlatformInfo = (platformId) => {
    return socialPlatforms.find(p => p.id === platformId) || { name: platformId, icon: Share2, color: 'bg-gray-500' };
  };

  const getProfileUrl = (platformId, username) => {
    if (!username) return '';
    
    const urls = {
      instagram: `https://instagram.com/${username.replace('@', '')}`,
      facebook: `https://facebook.com/${username.replace('@', '')}`,
      twitter: `https://twitter.com/${username.replace('@', '')}`,
      linkedin: `https://linkedin.com/in/${username.replace('@', '')}`,
      youtube: `https://youtube.com/@${username.replace('@', '')}`,
      github: `https://github.com/${username.replace('@', '')}`,
    };
    
    return urls[platformId] || `https://${platformId}.com/${username.replace('@', '')}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            شبکه‌های اجتماعی
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            لینک‌های شبکه‌های اجتماعی خود را اضافه کنید
          </p>
        </div>
        
        <Button
          onClick={() => setIsAdding(true)}
          variant="outline"
          icon={Plus}
        >
          اضافه کردن
        </Button>
      </div>

      {/* Add New Platform */}
      {isAdding && (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            اضافه کردن شبکه اجتماعی جدید
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
            {socialPlatforms
              .filter(platform => !socialLinks.find(link => link.platform === platform.id))
              .map(platform => {
                const IconComponent = platform.icon;
                return (
                  <button
                    key={platform.id}
                    onClick={() => setNewPlatform(platform.id)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      newPlatform === platform.id
                        ? 'border-navid-blue bg-navid-blue/10'
                        : 'border-gray-200 dark:border-gray-600 hover:border-navid-blue'
                    }`}
                  >
                    <div className="flex flex-col items-center space-y-2">
                      <div className={`w-10 h-10 ${platform.color} rounded-full flex items-center justify-center`}>
                        <IconComponent className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {platform.name}
                      </span>
                    </div>
                  </button>
                );
              })}
          </div>
          
          <div className="flex space-x-3 rtl:space-x-reverse">
            <Button
              onClick={addNewPlatform}
              disabled={!newPlatform}
              icon={Plus}
            >
              اضافه کردن
            </Button>
            <Button
              onClick={() => {
                setIsAdding(false);
                setNewPlatform('');
              }}
              variant="ghost"
            >
              انصراف
            </Button>
          </div>
        </div>
      )}

      {/* Social Links List */}
      <div className="space-y-4">
        {socialLinks
          .filter(link => socialPlatforms.find(p => p.id === link.platform))
          .map((link) => {
            const platformInfo = getPlatformInfo(link.platform);
            const IconComponent = platformInfo.icon;
            const profileUrl = getProfileUrl(link.platform, link.username);
            
            return (
              <div
                key={link.id}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6"
              >
                <div className="flex items-start space-x-4 rtl:space-x-reverse">
                  {/* Platform Icon */}
                  <div className={`w-12 h-12 ${platformInfo.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  
                  {/* Platform Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {platformInfo.name}
                      </h3>
                      <div className="flex space-x-2 rtl:space-x-reverse">
                        {profileUrl && (
                          <a
                            href={profileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 text-gray-500 hover:text-navid-blue transition-colors"
                            title="مشاهده پروفایل"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                        <button
                          onClick={() => setEditingId(editingId === link.id ? null : link.id)}
                          className="p-2 text-gray-500 hover:text-navid-blue transition-colors"
                          title="ویرایش"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(link.id)}
                          className="p-2 text-gray-500 hover:text-red-600 transition-colors"
                          title="حذف"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    {editingId === link.id ? (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            {platformInfo.name}
                          </label>
                          <input
                            type="text"
                            value={link.username}
                            onChange={(e) => handleInputChange(link.id, 'username', e.target.value)}
                            placeholder={platformInfo.placeholder}
                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-navid-blue focus:border-transparent"
                          />
                        </div>
                        
                        <div className="flex space-x-3 rtl:space-x-reverse">
                          <Button
                            onClick={() => setEditingId(null)}
                            size="small"
                          >
                            ذخیره
                          </Button>
                          <Button
                            onClick={() => setEditingId(null)}
                            variant="ghost"
                            size="small"
                          >
                            انصراف
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div>
                        {link.username ? (
                          <div className="space-y-2">
                            <p className="text-gray-900 dark:text-white font-medium">
                              {link.username}
                            </p>
                            {profileUrl && (
                              <a
                                href={profileUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center space-x-2 rtl:space-x-reverse text-navid-blue hover:underline text-sm"
                              >
                                <ExternalLink className="w-4 h-4" />
                                <span>مشاهده پروفایل</span>
                              </a>
                            )}
                          </div>
                        ) : (
                          <p className="text-gray-500 dark:text-gray-400 italic">
                            تنظیم نشده
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
      </div>

      {/* Save Button */}
      {socialLinks.some(link => link.username) && (
        <div className="flex justify-end">
          <Button onClick={handleSave} icon={Share2}>
            ذخیره شبکه‌های اجتماعی
          </Button>
        </div>
      )}

      {/* Tips */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
        <h4 className="font-medium text-blue-900 dark:text-blue-200 mb-2">
          نکات مفید:
        </h4>
        <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
          <li>• لینک‌های شبکه‌های اجتماعی در پروفایل عمومی شما نمایش داده می‌شوند</li>
          <li>• برای اینستاگرام و توییتر، نام کاربری را با @ وارد کنید</li>
          <li>• برای لینکدین، آدرس پروفایل کامل را وارد کنید</li>
          <li>• می‌توانید لینک‌ها را در هر زمان ویرایش یا حذف کنید</li>
        </ul>
      </div>
    </div>
  );
};

export default SocialSection;