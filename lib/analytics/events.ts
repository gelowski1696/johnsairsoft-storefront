export const analyticsEvents = {
  navOpen: "nav_open",
  searchSubmit: "search_submit",
  filterApply: "filter_apply",
  sortApply: "sort_apply",
  productSelect: "product_select",
  addToCart: "add_to_cart",
  beginCheckout: "begin_checkout",
  storeDirectionsClick: "store_directions_click",
  storePickupClick: "store_pickup_click",
  viewer3dOpen: "viewer_3d_open"
} as const;

export type AnalyticsEventName =
  (typeof analyticsEvents)[keyof typeof analyticsEvents];
