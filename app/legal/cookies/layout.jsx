import "../../style.scss";
import { metadataCookies } from '../../lib/seo';

export const metadata = metadataCookies;

export default function CookiesLayout({ children }) {
  return (
    <div className="master__gartalia">
      {children}
    </div>
  );
}
