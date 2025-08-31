import Image from "next/image";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <header className="bg-white shadow-md py-6 px-4 md:px-12 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="inline-block bg-gradient-to-tr from-blue-500 to-pink-400 p-2 rounded-full">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 11c2.21 0 4-1.79 4-4S14.21 3 12 3 8 4.79 8 7s1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4z"
              />
            </svg>
          </span>
          <h1 className="text-2xl font-bold text-gray-800">
            Directorate Data Portal
          </h1>
        </div>
        <div className="mt-4 md:mt-0">
          <span className="text-gray-500 text-sm">
            Empowering Social Welfare through Digital Transformation
          </span>
        </div>
      </header>

      <section className="max-w-6xl mx-auto py-12 px-4">
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-3">
            Welcome to the Directorate’s Unified Data Platform
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Streamline and manage comprehensive data for Persons with
            Disabilities, Civil Society Organizations, Special Education Schools,
            Drug Addict Centres, Child Protection Units, and more. Access, update,
            and analyze district-level information securely and efficiently.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard
            title="Persons with Disabilities"
            description="Maintain and analyze data of individuals with disabilities for better policy and support."
            icon={
              <svg
                className="w-8 h-8 text-blue-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="7" r="4" />
                <path d="M6 21v-2a4 4 0 018 0v2" />
              </svg>
            }
          />
          <FeatureCard
            title="Civil Society Organizations"
            description="Directory and monitoring of CSOs working in the social welfare sector."
            icon={
              <svg
                className="w-8 h-8 text-purple-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87M12 12a4 4 0 100-8 4 4 0 000 8z" />
              </svg>
            }
          />
          <FeatureCard
            title="Special Education Schools"
            description="Manage and update records of special education institutions and their students."
            icon={
              <svg
                className="w-8 h-8 text-pink-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M12 3v18m9-9H3" />
              </svg>
            }
          />
          <FeatureCard
            title="Drug Addict Centres"
            description="Track rehabilitation centres and monitor their activities and outcomes."
            icon={
              <svg
                className="w-8 h-8 text-green-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <rect x="3" y="11" width="18" height="10" rx="2" />
                <path d="M7 11V7a5 5 0 0110 0v4" />
              </svg>
            }
          />
          <FeatureCard
            title="Child Protection Units"
            description="Centralized data for child protection and welfare units at district level."
            icon={
              <svg
                className="w-8 h-8 text-yellow-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M12 8c-1.1 0-2 .9-2 2v2a2 2 0 104 0v-2c0-1.1-.9-2-2-2z" />
                <path d="M12 22c4.418 0 8-3.582 8-8a8 8 0 10-16 0c0 4.418 3.582 8 8 8z" />
              </svg>
            }
          />
          <FeatureCard
            title="Allied Offices & Units"
            description="Integrate and manage data from all allied offices, centres, and units."
            icon={
              <svg
                className="w-8 h-8 text-indigo-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
            }
          />
        </div>
      </section>

      <footer className="text-center py-6 text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Directorate Data Portal. All rights
        reserved.
      </footer>
    </main>
  );
}

function FeatureCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center hover:shadow-2xl transition">
      <div className="mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-800 mb-2 text-center">
        {title}
      </h3>
      <p className="text-gray-500 text-center">{description}</p>
    </div>
  );
}
