import React, { useState } from 'react';

import { useSelector } from 'react-redux';

// CSS Modülünü içe aktarma

import styles from './DashboardPage.module.css';
import plusIcon from "../../assets/icons/plusIcon.png";
import ModalAddTransaction from '../../components/modals/ModalAddTransaction/ModalAddTransaction';  



const DashboardPage = () => {

  // Modalın açık/kapalı durumu, amacınız buydu.

  const [isModalOpen, setIsModalOpen] = useState(false);

  const closeModal = () => setIsModalOpen(false);



  // Redux Store'dan kullanıcı bilgisini çekme

  // Canvas ortamında hata verir, ancak projeniz için doğru kullanımdır.

  const user = useSelector((state) => state.auth.user);



  const handleAction = () => {

    // AMAÇ: Artı ikonuna tıklayınca modal pencereyi açmak

    setIsModalOpen(true);

    console.log(`Kullanıcı ${user?.name || 'Bilinmeyen'} bir işlem başlattı.`);

  };



  // Kullanıcı bilgisi yüklenmediyse bekleme durumu

  // user objesi Redux'tan geldiği için bu kontrol önemlidir.

  if (!user) {

    return <div>Kullanıcı bilgileri yükleniyor...</div>;

  }



  return (

    <div className={styles.dashboardContainer}>

     

      {/* İçerik Kutusu */}

      <div className={styles.contentBox}>

        {/* ... */}

      </div>



      {/* İşlem Butonu - Tıklayınca Modal açar */}

      <button

        onClick={handleAction}

        className={styles.actionButton}

      >

        <img src={plusIcon} alt='EKLE' className={styles.actionIcon} />

      </button>



      {/* Modalın isModalOpen state'ine bağlı olarak render edilmesi */}

      {isModalOpen && (

            <ModalAddTransaction

                closeModal={closeModal} // <-- Hata DÜZELTİLDİ: handleCloseModal yerine closeModal kullanıldı

            />

        )}

    </div>

  );

};



export default DashboardPage;