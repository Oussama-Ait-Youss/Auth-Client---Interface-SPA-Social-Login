import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axiosConfig';

const Profile = () => {
  const { user, fetchUser, logout } = useContext(AuthContext);
  
  // Profile Update State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [profileMsg, setProfileMsg] = useState({ type: '', text: '' });
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  // Password Update State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newPasswordConfirm, setNewPasswordConfirm] = useState('');
  const [pwdMsg, setPwdMsg] = useState({ type: '', text: '' });
  const [isUpdatingPwd, setIsUpdatingPwd] = useState(false);

  // Account Deletion State
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
    }
  }, [user]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setIsUpdatingProfile(true);
    setProfileMsg({ type: '', text: '' });

    try {
      await api.put('/me', { name, email });
      setProfileMsg({ type: 'success', text: 'Profile updated successfully' });
      await fetchUser(); // refresh user data
    } catch (err) {
      setProfileMsg({ type: 'error', text: err.response?.data?.message || 'Failed to update profile' });
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setIsUpdatingPwd(true);
    setPwdMsg({ type: '', text: '' });

    if (newPassword !== newPasswordConfirm) {
      setPwdMsg({ type: 'error', text: 'New passwords do not match' });
      setIsUpdatingPwd(false);
      return;
    }

    try {
      await api.put('/me/password', { 
        current_password: currentPassword, 
        password: newPassword, 
        password_confirmation: newPasswordConfirm 
      });
      setPwdMsg({ type: 'success', text: 'Password updated successfully' });
      setCurrentPassword('');
      setNewPassword('');
      setNewPasswordConfirm('');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update password';
      setPwdMsg({ type: 'error', text: msg });
    } finally {
      setIsUpdatingPwd(false);
    }
  };

  const handleDeleteAccount = async () => {
    try {
      await api.delete('/me');
      await logout();
    } catch (err) {
      alert('Failed to delete account');
    }
  };

  // Determine if it's an OAuth account, which shouldn't change password
  // Assuming the user model might have `provider` or `google_id`/`github_id` field.
  const isOAuthAccount = user && (user.provider || user.google_id || user.github_id);

  if (!user) return null;

  return (
    <div className="profile-card">
      <h2 className="card-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>Account Settings</h2>
      
      <div className="profile-grid">
        {/* Update Profile Section */}
        <div className="profile-section">
          <h3>Profile Details</h3>
          <div className="divider" style={{ margin: '1rem 0' }}></div>
          
          {profileMsg.text && (
            <div className={profileMsg.type === 'success' ? 'success-message' : 'error-message'}>
              {profileMsg.text}
            </div>
          )}

          <form onSubmit={handleUpdateProfile}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={isUpdatingProfile}>
              {isUpdatingProfile ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>

        {/* Change Password Section */}
        <div className="profile-section">
          <h3>Change Password</h3>
          <div className="divider" style={{ margin: '1rem 0' }}></div>

          {isOAuthAccount ? (
             <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>
               You signed in using a Social Provider. Password changes are disabled for this account type.
             </p>
          ) : (
            <>
              {pwdMsg.text && (
                <div className={pwdMsg.type === 'success' ? 'success-message' : 'error-message'}>
                  {pwdMsg.text}
                </div>
              )}
              <form onSubmit={handleUpdatePassword}>
                <div className="form-group">
                  <label className="form-label">Current Password</label>
                  <input
                    type="password"
                    className="form-input"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">New Password</label>
                  <input
                    type="password"
                    className="form-input"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    minLength={8}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Confirm New Password</label>
                  <input
                    type="password"
                    className="form-input"
                    value={newPasswordConfirm}
                    onChange={(e) => setNewPasswordConfirm(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-outline" disabled={isUpdatingPwd}>
                  {isUpdatingPwd ? 'Updating...' : 'Update Password'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>

      {/* Danger Zone */}
      <div className="profile-section" style={{ marginTop: '2rem', border: '1px solid var(--danger-color)', background: 'rgba(239, 68, 68, 0.05)' }}>
        <h3 style={{ color: 'var(--danger-color)' }}>Danger Zone</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem', marginTop: '0.5rem' }}>
          Once you delete your account, there is no going back. Please be certain.
        </p>
        {!showDeleteModal ? (
          <button type="button" className="btn btn-danger" onClick={() => setShowDeleteModal(true)} style={{ width: 'auto' }}>
            Delete Account
          </button>
        ) : (
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>
            <p style={{ marginBottom: '1rem', fontWeight: 'bold' }}>Are you absolutely sure?</p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button onClick={handleDeleteAccount} className="btn btn-danger" style={{ width: 'auto' }}>Yes, delete</button>
              <button onClick={() => setShowDeleteModal(false)} className="btn btn-outline" style={{ width: 'auto' }}>Cancel</button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

export default Profile;
