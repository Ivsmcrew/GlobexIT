import React from "react";

import styles from "./UserModal.module.css";
import { User } from "../../types/user";
import closeIcon from "../../assets/icons/close.svg";
import useHandleOverflow from "./hooks/useHandleOverflow";

interface UserModalProps {
  user: User;
  onClose: () => void;
}

export default function UserModal({ user, onClose }: UserModalProps) {
	useHandleOverflow();

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.modalOverlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
				<div className={styles.header}>
					<h2>{user.name}</h2>
					<button
						className={styles.closeBtn}
						onClick={onClose}
					>
						<img
							src={closeIcon}
							alt="Закрыть"
						/>
					</button>
				</div>

				<div className={styles.info}>
					<div className={styles.field}>
						<span className={styles.label}>Телефон:</span>
						<span className={styles.value}>{user.phone}</span>
					</div>

					<div className={styles.field}>
						<span className={styles.label}>Почта:</span>
						<span className={styles.value}>{user.email}</span>
					</div>

					<div className={styles.field}>
						<span className={styles.label}>Дата приема:</span>
						<span className={styles.value}>{user.hire_date}</span>
					</div>

					<div className={styles.field}>
						<span className={styles.label}>Должность:</span>
						<span className={styles.value}>{user.position_name}</span>
					</div>

					<div className={styles.field}>
						<span className={styles.label}>Подразделение:</span>
						<span className={styles.value}>{user.department}</span>
					</div>
				</div>

				<div className={styles.additional}>
					<span className={styles.label}>Дополнительная информация:</span>
					<span className={styles.value}>
						Разработчики используют текст в качестве заполнителя макета страницы.
						Разработчики используют текст в качестве заполнителя макета страницы.
					</span>
				</div>
      </div>
    </div>
  );
}
