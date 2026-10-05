"use client";

import { useState } from 'react';
import styles from './MeetTheTeam.module.css';

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  initials: string;
  accentColor: string;
  accentGlow: string;
  accentRgb: string;
  linkedinUrl: string;
  loremParagraphs: string[];
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'liam',
    name: 'Liam Sterling',
    position: 'Lead 3D Artist',
    initials: 'LS',
    accentColor: '#00d2ff',
    accentGlow: 'rgba(0, 210, 255, 0.4)',
    accentRgb: '0, 210, 255',
    linkedinUrl: 'https://www.linkedin.com',
    loremParagraphs: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      'Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.',
    ],
  },
  {
    id: 'maya',
    name: 'Maya Chen',
    position: 'Senior Hard Surface Modeler',
    initials: 'MC',
    accentColor: '#10b981',
    accentGlow: 'rgba(16, 185, 129, 0.4)',
    accentRgb: '16, 185, 129',
    linkedinUrl: 'https://www.linkedin.com',
    loremParagraphs: [
      'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.',
      'Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit.',
      'Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.',
    ],
  },
  {
    id: 'lucas',
    name: 'Lucas Vance',
    position: 'Real-Time Technical Artist',
    initials: 'LV',
    accentColor: '#a855f7',
    accentGlow: 'rgba(168, 85, 247, 0.4)',
    accentRgb: '168, 85, 247',
    linkedinUrl: 'https://www.linkedin.com',
    loremParagraphs: [
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
      'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.',
      'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur vel illum qui dolorem eum fugiat.',
    ],
  },
  {
    id: 'chloe',
    name: 'Chloe Dubois',
    position: 'Environment & World Artist',
    initials: 'CD',
    accentColor: '#fb923c',
    accentGlow: 'rgba(251, 146, 60, 0.4)',
    accentRgb: '251, 146, 60',
    linkedinUrl: 'https://www.linkedin.com',
    loremParagraphs: [
      'Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur.',
      'Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus.',
      'Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.',
    ],
  },
  {
    id: 'nathan',
    name: 'Nathan Rodriguez',
    position: 'Vehicle Concept Designer',
    initials: 'NR',
    accentColor: '#38bdf8',
    accentGlow: 'rgba(56, 189, 248, 0.4)',
    accentRgb: '56, 189, 248',
    linkedinUrl: 'https://www.linkedin.com',
    loremParagraphs: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Phasellus imperdiet neque a pretium sodales.',
      'Mauris elementum, arcu nec scelerisque luctus, mi neque aliquet ligula, in interdum arcu lacus non sapien. Nullam ac ante mollis, fermentum lorem vitae, feugiat ipsum.',
      'Pellentesque eget interdum sapien. Suspendisse potenti. Quisque at dictum nisi. Fusce vitae arcu eget lectus dictum dictum vel ut tellus.',
    ],
  },
  {
    id: 'elena',
    name: 'Elena Fischer',
    position: 'Character & Texture Artist',
    initials: 'EF',
    accentColor: '#ec4899',
    accentGlow: 'rgba(236, 72, 153, 0.4)',
    accentRgb: '236, 72, 153',
    linkedinUrl: 'https://www.linkedin.com',
    loremParagraphs: [
      'Venenatis lectus magna fringilla urna porttitor rhoncus dolor purus non enim praesent elementum facilisis leo vel fringilla est ullamcorper eget nulla facilisi etiam dignissim diam quis.',
      'Eget sit amet tellus cras adipiscing enim eu turpis egestas pretium aenean pharetra magna ac placerat vestibulum lectus mauris ultrices eros in cursus turpis massa tincidunt dui.',
      'Morbi tristique senectus et netus et malesuada fames ac turpis egestas sed tempus urna et pharetra pharetra massa massa ultricies mi quis hendrerit dolor magna eget est lorem ipsum dolor sit amet.',
    ],
  },
  {
    id: 'marcus',
    name: 'Marcus Thorne',
    position: 'Lighting & LookDev Specialist',
    initials: 'MT',
    accentColor: '#f59e0b',
    accentGlow: 'rgba(245, 158, 11, 0.4)',
    accentRgb: '245, 158, 11',
    linkedinUrl: 'https://www.linkedin.com',
    loremParagraphs: [
      'Aliquam id diam maecenas ultricies mi eget mauris pharetra et ultrices neque ornare aenean euismod elementum nisi quis eleifend quam adipiscing vitae proin sagittis nisl rhoncus mattis rhoncus urna neque.',
      'Pretium fusce id velit ut tortor pretium viverra suspendisse potenti nullam ac tortor vitae purus faucibus ornare suspendisse sed nisi lacus sed viverra tellus in hac habitasse platea dictumst.',
      'Tincidunt nunc pulvinar sapien et ligula ullamcorper malesuada proin libero nunc consequat interdum varius sit amet mattis vulputate enim nulla aliquet porttitor lacus luctus accumsan tortor posuere.',
    ],
  },
];

export default function MeetTheTeam() {
  const [activeMemberId, setActiveMemberId] = useState<string>(TEAM_MEMBERS[0].id);

  const activeMember =
    TEAM_MEMBERS.find((m) => m.id === activeMemberId) || TEAM_MEMBERS[0];

  return (
    <section className={styles.teamSection} id="team">
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.badgeWrapper}>
            <span className={styles.badge}>Team</span>
          </div>
          <h2 className={styles.title}>Meet the Team</h2>
          <p className={styles.subtitle}>
            Meet our team that will work their magic on your projects.
          </p>
        </div>

        {/* Member Avatars Selector (Square with border radius) */}
        <div className={styles.avatarRow} role="tablist" aria-label="Team members">
          {TEAM_MEMBERS.map((member) => {
            const isActive = member.id === activeMember.id;
            return (
              <button
                key={member.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Select ${member.name}, ${member.position}`}
                className={`${styles.avatarBtn} ${isActive ? styles.avatarBtnActive : ''}`}
                onClick={() => setActiveMemberId(member.id)}
                style={
                  {
                    '--member-accent': member.accentColor,
                    '--member-glow': member.accentGlow,
                    '--accent-rgb': member.accentRgb,
                  } as React.CSSProperties
                }
              >
                <div className={styles.avatarInner}>
                  {/* Square placeholder with initials */}
                  <span className={styles.avatarInitials}>{member.initials}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Featured Active Member Showcase Card */}
        <div
          key={activeMember.id}
          className={`${styles.memberCard} glass`}
          style={
            {
              '--member-accent': activeMember.accentColor,
              '--member-glow': activeMember.accentGlow,
              '--accent-rgb': activeMember.accentRgb,
            } as React.CSSProperties
          }
        >
          {/* Top Neon Accent Line */}
          <div className={styles.cardAccentLine} />

          <div className={styles.cardGrid}>
            {/* Left Column: Square Image Placeholder with Border Radius */}
            <div className={styles.visualCol}>
              <div className={styles.squarePlaceholder}>
                {/* Tech grid overlay background */}
                <div className={styles.placeholderGrid} />

                {/* Central abstract avatar silhouette & initials */}
                <div className={styles.placeholderContent}>
                  <div className={styles.placeholderAvatarIcon}>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={styles.userIcon}
                    >
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <span className={styles.placeholderInitials}>
                    {activeMember.initials}
                  </span>
                  <span className={styles.placeholderMeta}>
                    [ 3D ARTIST PROFILE ]
                  </span>
                </div>

                {/* Corner accents */}
                <span className={`${styles.corner} ${styles.cornerTL}`} />
                <span className={`${styles.corner} ${styles.cornerTR}`} />
                <span className={`${styles.corner} ${styles.cornerBL}`} />
                <span className={`${styles.corner} ${styles.cornerBR}`} />
              </div>
            </div>

            {/* Right Column: Name -> Position -> Lorem Ipsum Text */}
            <div className={styles.textCol}>
              <div className={styles.headerInfo}>
                <h3 className={styles.memberName}>{activeMember.name}</h3>
                <p className={styles.memberPosition}>{activeMember.position}</p>
              </div>

              <div className={styles.loremContent}>
                {activeMember.loremParagraphs.map((paragraph, index) => (
                  <p key={index} className={styles.loremParagraph}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {activeMember.linkedinUrl && (
                <div className={styles.actionRow}>
                  <a
                    href={activeMember.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkedinBtn}
                    style={
                      {
                        '--btn-accent': activeMember.accentColor,
                        '--btn-glow': activeMember.accentGlow,
                        '--btn-rgb': activeMember.accentRgb,
                      } as React.CSSProperties
                    }
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      width="15"
                      height="15"
                      className={styles.linkedinIcon}
                    >
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.22a1.64 1.64 0 0 0-1.64 1.64c0 .91.73 1.64 1.64 1.64s1.64-.73 1.64-1.64A1.64 1.64 0 0 0 7.83 6.22Z" />
                    </svg>
                    <span>LinkedIn</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
