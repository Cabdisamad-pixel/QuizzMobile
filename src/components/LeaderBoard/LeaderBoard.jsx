import styles from "./LeaderBoard.module.css";

const data = [
  { id: 1, name: "David Renald", points: "2,469", color: "#d7f5d7" },
  { id: 2, name: "Donita Alla", points: "1,321", color: "#fff1d6" },
  { id: 3, name: "Steven Craig", points: "953", color: "#e6f2ff" },
  { id: 4, name: "Hendry Marney", points: "690", color: "#e6f9f2" },
  { id: 5, name: "Britney Desbow", points: "889", color: "#e6f2ff" },
  { id: 6, name: "Andreas Tango", points: "800", color: "#fff1d6" },
  { id: 7, name: "Renaldy Yolo", points: "780", color: "#ffe6e6" },
];

export default function LeaderBoard() {
  return (
    <div className={styles.container}>
      {data.map((user) => (
        <div key={user.id} className={styles.card}>
          <div className={styles.rank}>{user.id}</div>

          <div
            className={styles.avatar}
            style={{ backgroundColor: user.color }}
          />

          <div className={styles.info}>
            <h4>{user.name}</h4>
            <p>{user.points} points</p>
          </div>
        </div>
      ))}
    </div>
  );
}
