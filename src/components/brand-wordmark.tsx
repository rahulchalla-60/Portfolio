export function BrandWordmark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 200 40"
      {...props}
    >
      <text x="0" y="28" fill="currentColor" fontFamily="sans-serif" fontSize="24" fontWeight="bold">PORTFOLIO</text>
    </svg>
  )
}

export function getWordmarkSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 200 40"><text x="0" y="28" fill="currentColor" font-family="sans-serif" font-size="24" font-weight="bold">PORTFOLIO</text></svg>`
}

