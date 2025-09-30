import React from 'react';
import { Plus, Trash2, Sun, User, ExternalLink, LogOut } from 'lucide-react';

const Sidebar: React.FC = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <button className="new-conversation-btn">
          <Plus size={20} />
          <span>New conversation</span>
        </button>
      </div>
      
      <div className="sidebar-menu">
        <div className="menu-item">
          <div className="menu-icon">
            <Trash2 size={24} />
          </div>
          <span>Clear conversations</span>
        </div>
        
        <div className="menu-item">
          <div className="menu-icon">
            <Sun size={24} />
          </div>
          <span>Light mode</span>
        </div>
        
        <div className="menu-item">
          <div className="menu-icon">
            <User size={24} />
          </div>
          <span>My account</span>
        </div>
        
        <div className="menu-item">
          <div className="menu-icon">
            <ExternalLink size={24} />
          </div>
          <span>Updates & FAQ</span>
        </div>
        
        <div className="menu-item">
          <div className="menu-icon">
            <LogOut size={24} />
          </div>
          <span>Log out</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

