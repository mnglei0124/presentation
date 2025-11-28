"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FileText, CheckCircle } from 'lucide-react';

const dailyReports = [
  'DDAMOP_00085｜日本マクドナルド（株）_商品訴求_マクドナルド／商品訴求',
  'DDAMOP_00111｜日本マクドナルド（株）_商品訴求_マクドナルド／商品訴求_LINE（長期MS）',
  'DDAMOP_00086｜日本マクドナルド（株）_商品訴求_マクドナルド／商品訴求DV360 MS更新',
  'DDAMOP_00176｜日本マクドナルド（株）_マクドナルド／商品訴求_FBIG_MS更新',
  'DDAMOP_00097｜三井不動産リアルティ（株）*売却*【日次】進捗管理表更新',
  'DDAMOP_00276｜三井不動産リアルティ（株）_デジタルチラシYouTube_MS更新',
  'DDAMOP_00100｜ネスレ日本（株）_定期便_MS更新_日次レポート',
  'DDAMOP_00101｜ネスレ日本（株）_NAP_MS更新_日次レポート',
  'DDAMOP_01129｜ネスレ日本（株）_チョコラボ_MS更新_日次レポート',
  'DDAMOP_00007｜日本郵政（株）_JP CAST 記事誘導施策_日次レポート',
  'DDAMOP_00207｜三井不動産リアルティ（株）_デジタルチラシSNS_MS更新',
  'DDAMOP_00324｜サントリーウエルネス（株）_商材別進捗管理表更新_グルコサミン',
  'DDAMOP_00325｜サントリーウエルネス（株）_商材別進捗管理表更新_ロコモア',
  'DDAMOP_00326｜サントリーウエルネス（株）_商材別進捗管理表更新_ボディサポ',
  'DDAMOP_00328｜サントリーウエルネス（株）_商材別進捗管理表更新_DHA・セサミン',
  'DDAMOP_00329｜サントリーウエルネス（株）_商材別進捗管理表更新_セサミンバイタル',
  'DDAMOP_00330｜サントリーウエルネス（株）_商材別進捗管理表更新_オメガエイド',
  'DDAMOP_00751｜サントリーウエルネス（株）_商材別進捗管理表更新‗セサミンEX_日次レポート',
  'DDAMOP_01248｜サントリーウエルネス（株）_商材別進捗管理表更新_ピントW_日次レポート',
  'DDAMOP_01363｜聖教新聞社_聖教新聞_25年度配信_日次レポート',
  'DDAMOP_01342｜ＫＤＤＩ（株）_auでんき_日次レポート',
  'DDAMOP_00614｜日本マクドナルド（株）_商品訴求(MS作成)_日次レポート',
];

const weeklyReports = [
  'DDAMOP_01529｜ユニ・チャーム（株）_マミーポコ昼用ドラえもんIG_11/14~12/22_週次レポート',
  'DDAMOP_01494｜中部電力ミライズ（株）_機器販売施策_検索クエリレポート1110_週次レポート',
];

const ReportList = ({ title, reports }: { title: string, reports: string[] }) => (
  <div className="mb-12">
    <h3 className="text-2xl font-semibold mb-6 flex items-center">
      <FileText className="w-6 h-6 mr-3 text-accent" />
      {title}
    </h3>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {reports.map((report, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.02 }}
          className="group flex items-start p-4 rounded-lg border border-border/40 hover:bg-muted/30 hover:border-accent/30 transition-all duration-200"
        >
          <CheckCircle className="w-5 h-5 text-secondary mr-3 mt-0.5 shrink-0" />
          <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors font-mono">
            {report}
          </span>
        </motion.div>
      ))}
    </div>
  </div>
);

const AutomatedReports = () => {
  return (
    <section className="py-20 px-4 bg-muted/20">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Automated Reports</h2>
          <p className="text-muted-foreground">Real-time tracking of daily and weekly automated workflows</p>
        </motion.div>
        
        <ReportList title="Daily Reports" reports={dailyReports} />
        <ReportList title="Weekly Reports" reports={weeklyReports} />
      </div>
    </section>
  );
};

export default AutomatedReports;
