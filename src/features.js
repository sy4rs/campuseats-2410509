
// Week 8 B4: Pure function for Recently Viewed Vendors.
export function updateRecentVendors(existing, vendor) {
  return [
    {
      id: vendor.id,
      name: vendor.name,
    },
    ...existing.filter((item) => item.id !== vendor.id),
  ].slice(0, 5)
}
