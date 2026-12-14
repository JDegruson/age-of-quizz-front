import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Alert from "../../components/ui/Alert";
import Spinner from "../../components/ui/Spinner";
import LinkButton from "../../components/ui/LinkButton";
import AdventBadge from "./components/AdventBadge";
import Snowfall from "./components/Snowfall";
import { fetchAdventHallOfFame } from "../../services/adventApi";
import type { AdventHallOfFameEntry } from "../../types/advent";
import styles from "./AdventCalendar.module.css";

/** Les 24/24 de chaque année, dans l'ordre où ils ont fini le calendrier. */
const AdventHallOfFamePage: React.FC = () => {
  const [entries, setEntries] = useState<AdventHallOfFameEntry[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchAdventHallOfFame()
      .then((data) => {
        if (!cancelled) setEntries(data);
      })
      .catch(() => {
        if (!cancelled) setError("Le Hall of Fame est indisponible.");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!entries && !error) {
    return (
      <div className="text-center mt-5">
        <Spinner />
      </div>
    );
  }

  // Déjà triées par le back : année la plus récente d'abord.
  const years = [...new Set((entries ?? []).map((e) => e.year))];

  return (
    <div className={styles.page}>
      <Snowfall />
      <header className={styles.header}>
        <AdventBadge
          year={years[0] ?? new Date().getFullYear()}
          size={96}
          className={styles.fameHeroBadge}
        />
        <h1 className={styles.title}>Hall of Fame de l'avent</h1>
        <p className={styles.subtitle}>
          Ils ont trouvé les 24 cases du calendrier et portent le titre de
          Maître de l'Avent.
        </p>
        <LinkButton to="/advent" className="rounded-pill">
          Retour au calendrier
        </LinkButton>
      </header>

      {error && (
        <Alert className="mx-auto" style={{ maxWidth: 640 }}>
          {error}
        </Alert>
      )}

      {entries && entries.length === 0 && (
        <p className={styles.fameEmpty}>
          Personne n'a encore fait le sans-faute. À toi de jouer !
        </p>
      )}

      <div className={styles.fameYears}>
        {years.map((year) => (
          <section
            key={year}
            className={styles.board}
            aria-labelledby={`advent-fame-${year}`}
          >
            <h2
              id={`advent-fame-${year}`}
              className={`${styles.boardTitle} ${styles.fameTitle}`}
            >
              <AdventBadge year={year} size={28} />
              Maîtres de l'Avent {year}
            </h2>
            <ol className={styles.fameList}>
              {entries
                ?.filter((e) => e.year === year)
                .map((e) => (
                  <li key={e.userId}>
                    {e.userProfileId ? (
                      <Link to={`/profile/${e.userProfileId}`}>
                        {e.username}
                      </Link>
                    ) : (
                      e.username
                    )}
                  </li>
                ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
};

export default AdventHallOfFamePage;
