/**
 * Page loader view.
 */

import { PageSkeleton } from "@/components/shared/Skeleton";

/**
 * Renders the page loader component.
 */
function PageLoader() {
  return <PageSkeleton label="Loading page" />;
}

export default PageLoader;
