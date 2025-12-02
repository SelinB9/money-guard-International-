import React from 'react';
import styles from './Sidebar.module.css';
import { Link, useLocation } from 'react-router-dom';

// İkonlarınızı doğru yoldan import edin
import homeIcon from '../../../assets/icons/homeicon.png';
import statsIcon from '../../../assets/icons/statisticicon.png';

// 1. Dışa Aktarılacak Linkler Dizisi (Tasarıma göre sadece Home ve Statistics)
// 1. Linkler Dizisi (Import edilen ikonları doğrudan kullanır)
const navigationLinks = [
    // Home rotası
  { 
    id: 1, 
    path: "/", 
    label: "Home",
    iconSrc:homeIcon,
    iconName: "Home Icon" 
  },
  // Statistics rotası
  { 
    id: 2, 
    path: "/statistics", 
      label: "Statistics", 
    iconSrc:statsIcon,
    iconName: "Statistics Icon" 
  },
];

function Sidebar() {
const location = useLocation();
   return (
     <aside className={styles.sidebar}>
                
      {/* Navigation Linkleri*/}
      <nav className={styles.navigation}>
        <ul>
          {navigationLinks.map((link) => (
            <li key={link.id}>
              <Link 
                to={link.path} 
                className={`${styles.navLink} ${location.pathname === link.path ? styles.active : ''}`}
              >
                {/* IMG etiketi ve import edilen değişken kullanıldı */}
                <img src={link.iconSrc} alt={link.alt} className={styles.navIcon} /> 
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
</aside>
);
}
export default Sidebar;
