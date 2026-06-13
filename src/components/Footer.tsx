"use client";
import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css";
import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";

type Category = {
  id: string;
  name: string;
  slug: string;
  parent_id: string | null;
};

export function Footer() {
  const [footerCats, setFooterCats] = useState<Category[]>([]);

  useEffect(() => {
    const fetchCats = async () => {
      const supabase = createClient();
      const { data } = await supabase
        .from("categories")
        .select("id, name, slug, parent_id")
        .order("sort_order", { ascending: true });

      if (data) {
        // Render all parent categories in the footer dynamically
        const parents = (data as Category[]).filter(c => !c.parent_id);
        setFooterCats(parents);
      }
    };
    fetchCats();
  }, []);

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.col}>
            <Link href="/" className={styles.logo}>
              <Image 
                src="/logo.png" 
                alt="Shah Insights Logo" 
                className={styles.logoImg} 
                width={160}
                height={40}
              />
            </Link>
            <p className={styles.description}>
              The ultimate source for modern tech news, crypto updates, and online earning strategies. Minimalist premium reading experience.
            </p>
          </div>
          
          <div className={styles.col}>
            <h3 className={styles.heading}>Categories</h3>
            <ul className={styles.list}>
              {footerCats.length > 0 ? (
                footerCats.map(cat => (
                  <li key={cat.id}>
                    <Link href={`/category/${cat.slug}`} className={styles.link}>
                      {cat.name}
                    </Link>
                  </li>
                ))
              ) : (
                <>
                  <li><Link href="/category/online-earning" className={styles.link}>Online Earning</Link></li>
                  <li><Link href="/category/ai-tools" className={styles.link}>AI Tools</Link></li>
                </>
              )}
            </ul>
          </div>
          
          
          <div className={styles.col}>
            <h3 className={styles.heading}>Legal</h3>
            <ul className={styles.list}>
              <li><Link href="/privacy" className={styles.link}>Privacy Policy</Link></li>
              <li><Link href="/terms" className={styles.link}>Terms & Conditions</Link></li>
              <li><Link href="/disclaimer" className={styles.link}>Disclaimer</Link></li>
              <li><Link href="/about" className={styles.link}>About Us</Link></li>
              <li><Link href="/football" className={styles.link}>Football Center</Link></li>
              <li><Link href="/contact" className={styles.link}>Contact</Link></li>
            </ul>
          </div>
        </div>
        
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Shah Insights. All rights reserved. | Mubashir Shah – Founder, Shah Insights
          </p>
        </div>
      </div>
    </footer>
  );
}
