import { PageHeader } from "../../components/PageHeader";
import { MensajeTabla } from "./MensajesTabla";

export const MensajesPage = () => {
  return (
    <>
      <PageHeader titulo="Mensajes" subtitulo="MENSAJES" />
      <section className="relative w-full py-20 bg-white font-serif">
        <div className="max-w-7xl mx-auto px-4">
          <MensajeTabla />
        </div>
      </section>
    </>
  );
};