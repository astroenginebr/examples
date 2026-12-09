"use client";
// npm install @astroenginebr/js
import { AstroCheckout } from "@astroenginebr/js/react";
import { useEffect, useState } from "react";

export function Checkout() {
  const [clientSecret, setClientSecret] = useState<string>();

  useEffect(() => {
    fetch("/api/checkout-session", { method: "POST" })
      .then((response) => response.json())
      .then((data: { clientSecret?: string }) => setClientSecret(data.clientSecret));
  }, []);

  if (!clientSecret) return <p>Carregando o checkout…</p>;
  return (
    <AstroCheckout
      clientSecret={clientSecret}
      // Só interface: quem libera o acesso é o webhook payment.approved no seu servidor.
      onSuccess={(payment) => window.location.assign(`/obrigado?pedido=${payment.orderId}`)}
      onError={({ message }) => console.error(message)}
    />
  );
}
