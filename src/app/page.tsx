import { Button } from "@/components/ui/button";
import { EyeIcon, GlobeIcon, MonitorSmartphoneIcon, ServerIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const features = [
  {
    name: "Store your PDF files",
    description: "Keep your all files stored in a secure way, we dont read your pdf's so you can put up anything",
    icon: GlobeIcon
  },
  {
    name: "Interactive PDF Viewer",
    description: "Keep your all files stored in a secure way, we dont read your pdf's so you can put up anything",
    icon: EyeIcon
  },
  {
    name: "Closed Backup",
    description: "Keep your all files stored in a secure way, we dont read your pdf's so you can put up anything",
    icon: ServerIcon
  },
  {
    name: "Responsive across Devices",
    description: "Keep your all files stored in a secure way, we dont read your pdf's so you can put up anything",
    icon: MonitorSmartphoneIcon 
  }
]

export default function Home() {
  return (
    <main className="flex-1 overflow-scroll p-2 lg:p-5 bg-gradient-to-bl from-white to-indigo-600" >  
      <div className="bg-white py-24 sm:py-32 rounded-md drop-shadow-xl" > 
        <div className="flex flex-col justify-center items-center mx-auto max-w-7xl px-6 lg:px-8"  >
          <div className="mx-auto max-w-2xl sm:text-center" >
              <h2 className="text-base font-semibold leading-7 text-indigo-600" >Your interactive Document companion</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-6xl" >Trannsoform your PDFs into conversations</p>

              <p>
                Introducing{" "}
                <span className="font-bold text-indigo-600">Chat with PDF.</span>
                <br />
                <br /> Upload your document, and our chatbot will answer
                questions, summarize content, and answer all your Qs. Ideal for
                everyone, <span className="text-indigo-500">
                  Chat with PDF
                </span>{" "}
                turns static documents into{" "}
                <span className="font-bold">dynamic conversations</span>,
                enhancing productivity 10x fold effortlessly.
              </p>
          </div>

          <Button>
            <Link href='/dashboard'>Get Started</Link>
          </Button>
        </div>

        <div className="relative overflow-hidden pt-16" >
          <div className="mx-auto max-w-7xl px-6 lg:px-8" >
            <Image
              alt="App screenshot"
              src="https://i.imgur.com/VciRSTI.jpeg"
              width={2432} 
              height={1442}
              className="mb-[-0%] rounded-xl shadow-2xl ring-1 ring-gray-900/10"
            />
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-7xl px-6  sm:mt-20 md:mt-24 lg:px-8" >
          <dl className="mx-auto grid max-w-2xl grid-cols-1 gap-x-6 gap-y-10 text-base leading-7 text-gray-600 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16" >
            {features.map((feature, i)=> (
              <div key={i} className="relative pl-9" >
                <dt className="inline font-semibold text-gray-900" >  
                  <feature.icon 
                    aria-hidden="true"
                    className="absolute left-1 top-1 h-5 w-5 text-indigo-600"
                  />
                </dt>
                <dd>{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </main>
  );
}
