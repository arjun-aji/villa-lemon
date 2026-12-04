import { useState, useEffect } from "react";
import { DEFAULT_CONTACT } from "@/config/env";
import { getContactConfig } from "@/services/mediaService";
import type { ContactConfig } from "@/types/api";

export function useSiteConfig() {
  const [contact, setContact] = useState<ContactConfig>(DEFAULT_CONTACT);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    getContactConfig()
      .then((cfg) => {
        if (active) {
          setContact(cfg);
          setLoaded(true);
        }
      })
      .catch(() => {
        if (active) setLoaded(true);
      });

    return () => {
      active = false;
    };
  }, []);

  return { contact, loaded };
}
