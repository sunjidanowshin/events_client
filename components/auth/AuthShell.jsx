export default function AuthShell({ icon: Icon, title, subtitle, children, footer }) {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-base-200 px-4 py-16">
      <div className="w-full max-w-md">
        <div className="rounded-3xl border border-base-300 bg-base-100 p-6 shadow-xl sm:p-8">
          <div className="mb-6 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Icon className="text-2xl" />
            </span>
            <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-base-content">{title}</h1>
            <p className="mt-2 text-sm leading-6 text-base-content/65">{subtitle}</p>
          </div>
          {children}
        </div>
        {footer ? <div className="mt-6 text-center text-sm">{footer}</div> : null}
      </div>
    </section>
  );
}
