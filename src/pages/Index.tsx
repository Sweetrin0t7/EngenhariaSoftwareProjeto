import Header from "@/components/Header";
import DriverList from "@/components/DriverList";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <DriverList />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
