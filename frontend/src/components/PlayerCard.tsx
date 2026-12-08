import { Link } from "react-router-dom";
import type { PlayerSummary } from "../types";
import { money } from "../lib/format";
import Icon from "./Icon";
import Avatar, { Logo } from "./Avatar";

export default function PlayerCard({ p }: { p: PlayerSummary }) {
  return (
    <Link
      to={`/player/${p.player_id}`}
      className="group relative card p-4 flex flex-col gap-2 overflow-hidden
                 transition-colors hover:border-pitch-accent hover:bg-pitch-card2"
    >
      <div className="flex items-start gap-3">
        <Avatar src={p.photo} name={p.name} size={44} />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="font-semibold text-white truncate group-hover:text-pitch-accent transition-colors">
              {p.name}
            </div>
            <span className="shrink-0 text-xs text-pitch-sub">{p.role}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-pitch-sub truncate">
            <Logo src={p.club_logo} size={15} /> {p.club}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-pitch-sub truncate">{p.competition}</span>
        <span className="text-pitch-muted num">{p.age ? `${p.age}y` : ""}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-pitch-accent font-semibold num">{money(p.market_value_eur)}</span>
        <Icon name="chevronRight" size={16}
              className="text-pitch-muted group-hover:text-pitch-accent group-hover:translate-x-0.5 transition-all" />
      </div>
    </Link>
  );
}
