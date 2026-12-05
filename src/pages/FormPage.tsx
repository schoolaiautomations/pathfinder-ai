import { CareerForm } from "@/components/career/CareerForm";
import { Navbar } from "@/components/common/Navbar";
import { ContactUsSection } from "@/components/common/ContactUsSection";

const FormPage = () => {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Navbar backTo="/counsellor" backLabel="Dashboard" />
      <div className="max-w-4xl mx-auto pt-6 pb-16 px-4 flex-1 w-full">
        <CareerForm />
      </div>
      <ContactUsSection variant="light" withWrapperFooter />
    </main>
  );
};

export default FormPage;
