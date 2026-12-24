import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setSearch } from '../store/dashboardSlice';

// The slim top navigation bar with the global "Search anything..." field.
export default function Topbar() {
  const dispatch = useAppDispatch();
  const search = useAppSelector((s) => s.dashboard.search);

  return (
    <div className="topbar">
      <nav className="breadcrumb">
        <span className="muted">Home</span>
        <span className="sep">›</span>
        <span className="crumb-active">Dashboard V2</span>
      </nav>

      <div className="topbar-search">
        <span className="search-icon">⌕</span>
        <input
          placeholder="Search anything..."
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
        />
      </div>

      <div className="topbar-right">
        <span className="pill">◷ Last 2 days ▾</span>
      </div>
    </div>
  );
}
