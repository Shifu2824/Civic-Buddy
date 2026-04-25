import { TimelineStepper } from '@/components/ui/TimelineStepper';
import { UserPlus, CreditCard, MapPin, BookOpen, CalendarCheck, Tv, FileText, CheckCircle2 } from 'lucide-react';

export default function VotingPage() {
  const steps = [
    {
      id: 1,
      title: "Voter Registration",
      description: "Ensure you are 18+ and an Indian citizen. Apply online via NVSP or submit Form 6 to your local Electoral Registration Officer.",
      icon: <UserPlus className="w-5 h-5" />
    },
    {
      id: 2,
      title: "Get Voter ID Card (EPIC)",
      description: "Once your name is on the electoral roll, you will receive your Electors Photo Identity Card (EPIC) by post.",
      icon: <CreditCard className="w-5 h-5" />
    },
    {
      id: 3,
      title: "Check Constituency & Booth",
      description: "Search your name on the electoral roll via the Voter Helpline App to find your polling booth.",
      icon: <MapPin className="w-5 h-5" />
    },
    {
      id: 4,
      title: "Model Code of Conduct",
      description: "Once election dates are announced, the MCC kicks in to ensure fair campaigning. Follow updates from the Election Commission.",
      icon: <BookOpen className="w-5 h-5" />
    },
    {
      id: 5,
      title: "Polling Day",
      description: "Visit your assigned polling booth. Bring your Voter ID or any other approved photo ID (like Aadhaar or PAN card).",
      icon: <CalendarCheck className="w-5 h-5" />
    },
    {
      id: 6,
      title: "EVM Voting",
      description: "Press the blue button on the Electronic Voting Machine (EVM) against the name/symbol of your chosen candidate or NOTA.",
      icon: <Tv className="w-5 h-5" />
    },
    {
      id: 7,
      title: "Verify via VVPAT",
      description: "A paper slip will be visible for 7 seconds behind the glass window of the VVPAT, allowing you to verify your vote.",
      icon: <FileText className="w-5 h-5" />
    },
    {
      id: 8,
      title: "Results Declaration",
      description: "On counting day, votes are tallied, and the candidate with the highest valid votes is declared the winner.",
      icon: <CheckCircle2 className="w-5 h-5" />
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">How to Vote in India</h1>
        <p className="mt-3 text-lg text-gray-500 max-w-2xl mx-auto">
          A simple step-by-step guide to exercising your democratic right, from registration to casting your vote.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100">
        <TimelineStepper steps={steps} />
      </div>

      <div className="mt-10 bg-blue-50 rounded-2xl p-6 border border-blue-100 text-center">
        <h3 className="font-bold text-gray-900 text-lg mb-2">Did you know?</h3>
        <p className="text-gray-600">
          The Election Commission sets up polling stations even for a single voter in remote areas, like in the Gir Forest of Gujarat, to ensure everyone can vote!
        </p>
      </div>
    </div>
  );
}
