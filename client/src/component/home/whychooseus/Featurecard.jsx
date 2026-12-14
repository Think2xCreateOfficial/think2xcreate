import { MapPin, TrendingUp, MessageSquare, BadgeDollarSign, Settings2, Star } from "lucide-react";

// Explicit icon registry to allow full bundler tree-shaking
const ICON_MAP = {
  MapPin,
  TrendingUp,
  MessageSquare,
  BadgeDollarSign,
  Settings2,
  Star
};

function FeatureCard({ icon, title, description, highlight, styles }) {
  const Icon = ICON_MAP[icon] || Star;

  return (
    <div className={styles.card(highlight)}>
      {highlight && (
        <span className={styles.highlightBadge}>
          Most Valued
        </span>
      )}
      <div className={styles.iconWrapper(highlight)}>
        <Icon size={22} />
      </div>
      <div>
        <h3 className={styles.cardTitle(highlight)}>{title}</h3>
        <p className={styles.cardDescription(highlight)}>{description}</p>
      </div>
    </div>
  );
}

export default FeatureCard;