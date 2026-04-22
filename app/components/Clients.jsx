import Image from "next/image";

const clients = [
  {
    name: "Reliance",
    src: "/company/rel.png",
    width: 128,
    height: 70,
    className: "w-[112px] sm:w-[128px]",
  },
  {
    name: "HCL",
    src: "/company/hcl.png",
    width: 170,
    height: 52,
    className: "w-[120px] sm:w-[150px]",
  },
  {
    name: "IBM",
    src: "/company/ibm.png",
    width: 120,
    height: 52,
    className: "w-[82px] sm:w-[102px]",
  },
  {
    name: "CRIF",
    src: "/company/crif.png",
    width: 142,
    height: 60,
    className: "w-[108px] sm:w-[132px]",
  },
  {
    name: "ADP",
    src: "/company/adp.svg",
    width: 118,
    height: 58,
    className: "w-[88px] sm:w-[108px]",
  },
  {
    name: "Bayer",
    src: "/company/bayer.svg",
    width: 108,
    height: 108,
    className: "w-[80px] sm:w-[96px]",
  },
];

export default function Clients() {
  return (
    <section
      id="clients"
      className="mx-auto w-full max-w-[1365px] bg-white px-6 py-24 sm:px-10 lg:px-14 lg:py-28"
    >
      <div className="mx-auto max-w-[980px] text-center">
        <h2 className="text-[34px] font-bold tracking-[-0.04em] text-[#111827] sm:text-[46px]">
          Our Proven <span className="text-[#2d6fe5]">Partnerships</span>
        </h2>
        <p className="mt-3 text-[20px] tracking-[-0.02em] text-[#1f2937]">
          Successful Collaborations With the{" "}
          <span className="text-[#2d6fe5]">Industry&apos;s Best</span>
        </p>
      </div>

      <div className="mx-auto mt-16 grid max-w-[1180px] grid-cols-2 items-center justify-items-center gap-x-8 gap-y-12 sm:grid-cols-3 lg:mt-20 lg:grid-cols-6 lg:gap-x-10">
        {clients.map((client) => (
          <div
            key={client.name}
            className="flex min-h-[110px] w-full items-center justify-center"
          >
            <Image
              src={client.src}
              alt={`${client.name} logo`}
              width={client.width}
              height={client.height}
              className={`${client.className} h-auto object-contain`}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
