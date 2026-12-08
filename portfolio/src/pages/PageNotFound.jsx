import { TransitionLink as Link } from "../component/TransitionLinks";
import ContentPage from "../component/ContentPage";

export default function PageNotFound() {
  return (
    <ContentPage eyebrow="404" title="Page not found">
      <Link to="/" className="mt-6 inline-block text-emerald-300 underline underline-offset-4">Back to home</Link>
    </ContentPage>
  );
}
