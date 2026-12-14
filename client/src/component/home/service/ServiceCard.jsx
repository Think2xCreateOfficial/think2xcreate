import { MousePointerClick, Users, FileText, Video, Zap } from "lucide-react";

// Explicit icon registry to allow full bundler tree-shaking
const ICON_MAP = {
  MousePointerClick,
  Users,
  FileText,
  Video,
  Zap
};

function ServiceCard({ icon, title, tagline, description, styles }) {
  const Icon = ICON_MAP[icon] || Zap;

  return (
    <div className={styles.card}>
      <div className={styles.iconWrapper}>
        <Icon size={22} />
      </div>
      <div>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardTagline}>{tagline}</p>
        <p className={styles.cardDescription}>{description}</p>
      </div>
    </div>
  );
}

export default ServiceCard;