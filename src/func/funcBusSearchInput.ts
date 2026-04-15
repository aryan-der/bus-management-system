
  export const formatPlate = (value: string) => {
    const cleaned = value.toUpperCase().replace(/[^A-Z0-9]/g, "")

    const parts = [
      cleaned.slice(0, 2),
      cleaned.slice(2, 4),
      cleaned.slice(4, 6),
      cleaned.slice(6, 10),
    ]

    return parts.filter(Boolean).join("-")
  }