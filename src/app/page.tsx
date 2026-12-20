import { RoomProvider } from "@/components/Room";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Statement } from "@/components/Statement";
import { Salon } from "@/components/Salon";
import { CloseReading } from "@/components/CloseReading";
import { Papers } from "@/components/Papers";
import { Process } from "@/components/Process";
import { Studio } from "@/components/Studio";
import { IndexList } from "@/components/IndexList";
import { Faq } from "@/components/Faq";
import { Enquire } from "@/components/Enquire";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <RoomProvider>
      <Nav />
      <main>
        <Hero />
        <Statement />
        <Salon />
        <CloseReading />
        <Papers />
        <Process />
        <Studio />
        <IndexList />
        <Enquire />
        <Faq />
      </main>
      <Footer />
    </RoomProvider>
  );
}
