import React from "react";

import styles from "./UserCard.module.css";
import phoneIcon from "../../assets/icons/phone.svg";
import mailIcon from "../../assets/icons/mail.svg";
import { User } from "../../types/user";

interface UserCardProps {
  user: User;
  onClick: () => void;
}

export default function UserCard({ user, onClick }: UserCardProps) {
  return (
    <div
			className={styles.userCard}
			onClick={onClick}
		>
      <h2>{user.name}</h2>
			<address className={styles.userAddress}>
      	<p className={styles.addressFeature}>
					<img
						src={phoneIcon}
						alt="Телефон"
						className={styles.icon}
					/>
					{user.phone}
				</p>
      	<p className={styles.addressFeature}>
					<img
						src={mailIcon}
						alt="Почта"
						className={styles.icon}
					/>
					{user.email}
				</p>
			</address>
    </div>
  );
}
