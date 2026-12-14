import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProfileAvatar from "../../profile/ProfileAvatar";
import { useUser } from "../../../context/UserContext";
import { fetchDailyRiddleRanking } from "../../../services/dailyRiddleApi";
import type { DailyRiddleRanking as Ranking } from "../../../types/dailyRiddle";
import leaderboardStyles from "../../leaderboard/LeaderboardPage.module.css";
import styles from "../DailyRiddle.module.css";

const RANK_CLASS: Record<number, string> = {
  1: leaderboardStyles.rank1,
  2: leaderboardStyles.rank2,
  3: leaderboardStyles.rank3,
};

const plural = (n: number, word: string) => `${n} ${word}${n > 1 ? "s" : ""}`;

const formatDuration = (seconds: number | null) => {
  if (seconds === null) return "durée inconnue";
  if (seconds < 60) return `${seconds} s`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ${String(seconds % 60).padStart(2, "0")} s`;
  return `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, "0")} min`;
};

interface DailyRiddleRankingProps {
  /** Rechargé quand il change (ex. le joueur vient de trouver). */
  refreshKey: string;
  isLoggedIn: boolean;
}

/** Gagnants de l'énigme du jour : le moins d'indices, puis le plus rapide. */
const DailyRiddleRanking: React.FC<DailyRiddleRankingProps> = ({
  refreshKey,
  isLoggedIn,
}) => {
  const { user } = useUser();
  const ownProfileId = user?.userProfile?.id;
  const [ranking, setRanking] = useState<Ranking | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchDailyRiddleRanking()
      .then((data) => {
        if (!cancelled) {
          setRanking(data);
          setError(false);
        }
      })
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  if (error && !ranking) return null;

  return (
    <section className={styles.ranking} aria-labelledby="daily-riddle-ranking">
      <h3 id="daily-riddle-ranking" className={styles.rankingTitle}>
        <i className="bi bi-trophy me-2" aria-hidden="true"></i>
        Classement du jour
      </h3>
      <p className={styles.rankingDescription}>
        Le moins d'indices utilisés d'abord, puis le plus rapide depuis
        l'ouverture de l'énigme.
      </p>

      {!ranking ? (
        <p className={leaderboardStyles.empty}>Chargement...</p>
      ) : ranking.entries.length === 0 ? (
        <p className={leaderboardStyles.empty}>
          Personne n'a encore trouvé l'énigme du jour.
        </p>
      ) : (
        <ol className={leaderboardStyles.list}>
          {ranking.entries.map((entry) => {
            const isMe = entry.userProfileId === ownProfileId;
            return (
              <li
                key={entry.userProfileId}
                className={`${leaderboardStyles.row} ${
                  isMe ? leaderboardStyles.rowMe : ""
                }`}
              >
                <span
                  className={`${leaderboardStyles.rank} ${RANK_CLASS[entry.rank] ?? ""}`}
                >
                  {entry.rank}
                </span>
                <span className={leaderboardStyles.avatar}>
                  <ProfileAvatar
                    avatar={entry.avatar}
                    pseudo={entry.pseudo}
                    size={36}
                  />
                </span>
                <div className={leaderboardStyles.player}>
                  <Link
                    to={`/profile/${entry.userProfileId}`}
                    className={leaderboardStyles.pseudo}
                  >
                    {entry.pseudo}
                    {isMe && " (vous)"}
                  </Link>
                  <div className={leaderboardStyles.sample}>
                    {plural(entry.attempts, "tentative")}
                  </div>
                </div>
                <span className={leaderboardStyles.value}>
                  {plural(entry.hintsUsed, "indice")}
                  <span className={styles.rankingDuration}>
                    {formatDuration(entry.durationSeconds)}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      )}

      {!isLoggedIn && (
        <p className="text-secondary small mt-2 mb-0">
          <Link to="/login">Connecte-toi</Link> pour apparaître dans le
          classement.
        </p>
      )}
    </section>
  );
};

export default DailyRiddleRanking;
