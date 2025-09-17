import { useRef } from "react";
import emailjs from "@emailjs/browser";

function ContactPage() {
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs
            .sendForm("service_78sojl2", "template_f6j3u0h", form.current, {
                publicKey: "9rVLrLlOHAPMrTMer",
            })
            .then(
                () => {
                    alert("¡Mensaje enviado con éxito a Palaciomazosamuel@gmail.com!");
                    form.current.reset();
                },
                (error) => {
                    console.error("FAILED...", error.text);
                    alert("Hubo un error al enviar el mensaje.");
                }
            );
    };

    return (
        <div className="flex flex-col items-center text-center w-full min-h-screen bg-[#1B1718]">
            <section className="text-white w-full py-20 flex-grow flex flex-col items-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Contáctanos ⚽</h1>
                <p className="text-lg md:text-xl max-w-2xl mb-6">
                    ¿Tienes alguna jugada en mente o necesitas un pase de asistencia?
                    Envíanos tu mensaje y lo responderemos como un buen equipo.
                </p>

                <form
                    ref={form}
                    onSubmit={sendEmail}
                    className="w-full max-w-xl p-6 bg-white rounded-2xl shadow-lg text-black"
                >
                    {/* Nombre */}
                    <div className="mb-4">
                        <label
                            htmlFor="user_name"
                            className="block text-left text-gray-700 font-semibold mb-2"
                        >
                            Nombre del Jugador
                        </label>
                        <input
                            type="text"
                            id="user_name"
                            name="user_name"
                            placeholder="Ej: James Rodríguez"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            required
                        />
                    </div>

                    {/* Correo */}
                    <div className="mb-4">
                        <label
                            htmlFor="user_email"
                            className="block text-left text-gray-700 font-semibold mb-2"
                        >
                            Correo del Equipo
                        </label>
                        <input
                            type="email"
                            id="user_email"
                            name="user_email"
                            placeholder="ejemplo@equipo.com"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            required
                        />
                    </div>

                    {/* Mensaje */}
                    <div className="mb-6">
                        <label
                            htmlFor="message"
                            className="block text-left text-gray-700 font-semibold mb-2"
                        >
                            Tu Jugada (Mensaje)
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            rows="5"
                            placeholder="Cuéntanos tu jugada maestra..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            required
                        ></textarea>
                    </div>

                    {/* Botón */}
                    <button
                        type="submit"
                        className="w-full bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-500 hover:text-black transition"
                    >
                        ⚽ Enviar Pase
                    </button>
                </form>
            </section>
        </div>
    );
}

export default ContactPage;
