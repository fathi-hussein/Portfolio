
function Contact() {
  return (
    <section className="w-full max-w-2xl">
      <h1 className="mb-8 text-3xl font-semibold tracking-tight text-[#E4EBF2]">
        Contact
      </h1>

      <p className="mb-8 max-w-lg leading-8 text-[#7E90A6]">
        Have a project in mind, an opportunity, or just want to
        connect? Feel free to reach out.
      </p>

      <a
        href="mailto:fathi.hussein.dev@gmail.com"
        className="inline-flex items-center gap-2 text-[#9BB5D4] transition-colors hover:text-[#E4EBF2]"
      >
        Get in touch
        <span aria-hidden="true">↗</span>
      </a>
    </section>
  )
}

export default Contact
