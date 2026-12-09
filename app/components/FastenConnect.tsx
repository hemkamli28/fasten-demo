'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './FastenConnect.module.css';

type ConnectedSystem = {
  org_connection_id: string;
  platform_type: string;
  connection_status: string;
};

export default function FastenConnect() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [systems, setSystems] = useState<ConnectedSystem[]>([]);

  useEffect(() => {
    let cancelled = false;
    let element: HTMLElement | null = null;

    const handleEvent = (event: Event) => {
      const customEvent = event as CustomEvent;

      try {
        const rawData = customEvent.detail.data;
        const payload =
          typeof rawData === 'string' ? JSON.parse(rawData) : rawData;

        if (payload.event_type === 'widget.complete') {
          const connections = payload.data || [];

          setSystems((previous) => {
            const updated = [...previous];

            connections.forEach((connection: ConnectedSystem) => {
              const exists = updated.some(
                (item) =>
                  item.org_connection_id === connection.org_connection_id,
              );

              if (!exists) updated.push(connection);
            });

            return updated;
          });
        }
      } catch (error) {
        console.error('Fasten event error:', error);
      }
    };

    const initialize = async () => {
      await customElements.whenDefined('fasten-stitch-element');

      if (cancelled || !containerRef.current) return;

      containerRef.current.innerHTML = '';

      element = document.createElement('fasten-stitch-element');

      element.setAttribute(
        'public-id',
        process.env.NEXT_PUBLIC_FASTEN_PUBLIC_ID!,
      );

      element.addEventListener('eventBus', handleEvent);

      containerRef.current.appendChild(element);
    };

    initialize();

    return () => {
      cancelled = true;

      if (element) {
        element.removeEventListener('eventBus', handleEvent);
        element.remove();
      }
    };
  }, []);

  const formatName = (name: string) =>
    name.replace(/[_-]/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.brand}>Fasten Connect</div>

          <span className={styles.headerTag}>Fasten Stitch Integration</span>
        </header>

        {/* Hero section */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>HEALTH DATA INTEGRATION</span>

            <h1>
              Your health records,
              <br />
              all in one place.
            </h1>

            <p>
              Securely connect your healthcare providers and bring your medical
              records together in one place.
            </p>

            <div className={styles.connectArea}>
              <div ref={containerRef} />
              <span className={styles.connectHint}>
                Connect with your healthcare provider
              </span>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.visualCircle}>
              <div className={styles.visualIcon}>✚</div>
            </div>
            <div className={styles.visualText}>
              <strong>One connected health profile</strong>
              <span>Bringing your records together</span>
            </div>
          </div>
        </section>

        {/* Connected systems */}
        <section className={styles.systemsSection}>
          <div className={styles.sectionHeader}>
            <div>
              <h2>Connected Healthcare Systems</h2>
              <p>Manage your linked healthcare providers.</p>
            </div>

            <div className={styles.countBadge}>
              <span>{systems.length}</span>
              {systems.length === 1 ? ' Connection' : ' Connections'}
            </div>
          </div>

          {systems.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>⌂</div>
              <h3>No healthcare systems connected</h3>
              <p>
                Connect a healthcare provider to see your health records here.
              </p>
            </div>
          ) : (
            <div className={styles.systemGrid}>
              {systems.map((system) => (
                <div
                  className={styles.systemCard}
                  key={system.org_connection_id}
                >
                  <div className={styles.cardTop}>
                    <div className={styles.providerIcon}>✚</div>

                    <span className={styles.status}>
                      <span className={styles.statusDot} />
                      {formatName(system.connection_status)}
                    </span>
                  </div>

                  <h3>{formatName(system.platform_type)}</h3>

                  <p className={styles.providerLabel}>Healthcare Provider</p>

                  <div className={styles.cardDivider} />

                  <div className={styles.connectionInfo}>
                    <span>Connection ID</span>
                    <code>{system.org_connection_id}</code>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className={styles.footer}>
          <span>Fasten Stitch Integration</span>
        </footer>
      </div>
    </main>
  );
}
