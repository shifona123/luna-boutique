
import { Link } from 'react-router-dom'
import {
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
  HiOutlineInformationCircle,
} from 'react-icons/hi2'

const measurements = [
  {
    number: '01',
    title: 'Bust',
    description:
      'Wrap the measuring tape around the fullest part of your bust. Keep the tape straight across your back.',
    image:
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80',
  },
  {
    number: '02',
    title: 'Waist',
    description:
      'Measure around your natural waist, usually the narrowest part of your torso. Keep your stomach relaxed.',
    image:
      'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=600&q=80',
  },
  {
    number: '03',
    title: 'Hips',
    description:
      'Stand with your feet together and measure around the fullest part of your hips and seat.',
    image:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80',
  },
  {
    number: '04',
    title: 'Shoulder',
    description:
      'Measure from the edge of one shoulder to the other, following the natural line across your back.',
    image:
      'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=600&q=80',
  },
  {
    number: '05',
    title: 'Dress Length',
    description:
      'Measure from the top of your shoulder down to the length where you want your dress to end.',
    image:
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=600&q=80',
  },
]

const sizeChart = [
  { size: 'XS', bust: '30–32', waist: '24–26', hips: '34–36' },
  { size: 'S', bust: '32–34', waist: '26–28', hips: '36–38' },
  { size: 'M', bust: '34–36', waist: '28–30', hips: '38–40' },
  { size: 'L', bust: '36–38', waist: '30–32', hips: '40–42' },
  { size: 'XL', bust: '38–40', waist: '32–34', hips: '42–44' },
  { size: 'XXL', bust: '40–42', waist: '34–36', hips: '44–46' },
]

const MeasurementGuide = () => {
  return (
    <main className="min-h-screen bg-[#fbf9f6] text-[#493e35]">
      {/* HERO */}
      <section className="border-b border-[#e9e1d8]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 md:py-20 lg:px-12">
          <div>
            <Link
              to="/customize-dress"
              className="mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#ad8170] transition hover:text-[#493e35]"
            >
              <HiOutlineArrowLeft />
              Back to Custom Design
            </Link>

            <p className="text-xs uppercase tracking-[0.3em] text-[#ad8170]">
              The LUNA Fitting Room
            </p>

            <h1 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
              The Perfect Fit
              <br />
              <span className="italic text-[#ad8170]">
                Starts With You.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-7 text-[#81766d] sm:text-base">
              A beautiful dress begins with the right measurements. Follow
              our simple guide to help you choose your size and create an
              outfit that feels made just for you.
            </p>

            <a
              href="#measurement-steps"
              className="mt-8 inline-flex items-center gap-3 bg-[#493e35] px-7 py-4 text-xs uppercase tracking-[0.18em] text-white transition hover:bg-[#ad8170]"
            >
              Learn to Measure
              <HiOutlineArrowRight className="text-base" />
            </a>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -bottom-4 -left-4 h-full w-full border border-[#d8c8b8]" />

            <img
              src="https://images.unsplash.com/photo-1550614000-4895a10e1bfd?auto=format&fit=crop&w=1000&q=85"
              alt="Elegant fashion dress in a boutique"
              className="relative h-[400px] w-full object-cover sm:h-[500px]"
            />

            <div className="absolute bottom-5 left-5 bg-[#fbf9f6]/95 px-5 py-4">
              <p className="font-serif text-xl italic">
                Made to fit. Made to love.
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#ad8170]">
                LUNA Boutique
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MEASUREMENT TIPS */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: 'Use a soft tape',
              text: 'A flexible tailor measuring tape gives the best results.',
            },
            {
              title: 'Keep it comfortable',
              text: 'Keep the tape close to your body without pulling it tight.',
            },
            {
              title: 'Measure twice',
              text: 'Double-check every measurement before selecting your size.',
            },
          ].map((tip) => (
            <div
              key={tip.title}
              className="border border-[#e9e1d8] bg-white p-6"
            >
              <HiOutlineCheckCircle className="text-2xl text-[#ad8170]" />
              <h3 className="mt-4 font-serif text-xl">{tip.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#81766d]">
                {tip.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* MEASUREMENT STEPS */}
      <section
        id="measurement-steps"
        className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16 lg:px-12"
      >
        <div className="mb-10 max-w-xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#ad8170]">
            Your Step-by-Step Guide
          </p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
            Know Your Measurements
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#81766d]">
            Take each measurement carefully. For the most accurate fit, ask
            someone to help you measure your back and shoulder.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {measurements.map((item) => (
            <article
              key={item.number}
              className="group overflow-hidden border border-[#e9e1d8] bg-white"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={`${item.title} measurement guide`}
                  loading="lazy"
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 bg-[#fbf9f6] px-3 py-2 font-serif text-sm">
                  {item.number}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-serif text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#81766d]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SIZE CHART */}
      <section className="bg-[#f2ede6]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20 lg:px-12">
          <div className="mx-auto mb-10 max-w-xl text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-[#ad8170]">
              Find Your Size
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              The LUNA Size Guide
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#81766d]">
              All measurements below are in inches. This chart is a general
              reference; sizing can vary by garment, fabric, and design.
            </p>
          </div>

          <div className="overflow-x-auto border border-[#e3d9ce] bg-white">
            <table className="w-full min-w-[550px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#493e35] text-white">
                  <th className="px-5 py-4 font-normal">Size</th>
                  <th className="px-5 py-4 font-normal">Bust (in)</th>
                  <th className="px-5 py-4 font-normal">Waist (in)</th>
                  <th className="px-5 py-4 font-normal">Hips (in)</th>
                </tr>
              </thead>

              <tbody>
                {sizeChart.map((item, index) => (
                  <tr
                    key={item.size}
                    className={
                      index % 2 === 0
                        ? 'bg-[#fbf9f6]'
                        : 'bg-white'
                    }
                  >
                    <td className="border-b border-[#eee6de] px-5 py-4 font-medium">
                      {item.size}
                    </td>
                    <td className="border-b border-[#eee6de] px-5 py-4 text-[#81766d]">
                      {item.bust}
                    </td>
                    <td className="border-b border-[#eee6de] px-5 py-4 text-[#81766d]">
                      {item.waist}
                    </td>
                    <td className="border-b border-[#eee6de] px-5 py-4 text-[#81766d]">
                      {item.hips}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex items-start gap-3 text-sm leading-6 text-[#81766d]">
            <HiOutlineInformationCircle className="mt-1 shrink-0 text-lg text-[#ad8170]" />
            <p>
              These are illustrative standard sizes, not guaranteed body-fit
              measurements. For custom-made dresses, enter your actual
              measurements and confirm the final fit with the boutique.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 md:py-24">
        <p className="text-xs uppercase tracking-[0.3em] text-[#ad8170]">
          Your Dress, Your Story
        </p>

        <h2 className="mt-5 font-serif text-3xl leading-tight sm:text-5xl">
          Now, Let's Create Something Beautiful.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#81766d]">
          You've got the measurements. Now bring your personal style to life
          with a dress designed around your vision.
        </p>

        <Link
          to="/customize-dress"
          className="mt-8 inline-flex items-center gap-3 bg-[#493e35] px-8 py-4 text-xs uppercase tracking-[0.18em] text-white transition hover:bg-[#ad8170]"
        >
          Customize Your Dress
          <HiOutlineArrowRight className="text-base" />
        </Link>
      </section>
    </main>
  )
}

export default MeasurementGuide
