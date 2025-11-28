"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FileText, CheckCircle, BarChart } from 'lucide-react';

const dailyReports = [
  'DDAMOP_00085｜日本マクドナルド（株）_商品訴求_マクドナルド／商品訴求',
  'DDAMOP_00111｜日本マクドナルド（株）_商品訴求_マクドナルド／商品訴求_LINE（長期MS）',
  'DDAMOP_00086｜日本マクドナルド（株）_商品訴求_マクドナルド／商品訴求DV360 MS更新',
  'DDAMOP_00176｜日本マクドナルド（株）_マクドナルド／商品訴求_FBIG_MS更新',
  'DDAMOP_00097｜三井不動産リアルティ（株）_売却_【日次】進捗管理表更新',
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
  'DDAMOP_00089｜日本マクドナルド（株）_MDS_日次レポート',
  'DDAMOP_00103｜ネスレ日本（株）_POC_MS更新_日次レポート',
  'DDAMOP_01285｜エランコジャパン（株）_エランコジャパン_GoogleSearch_20250417_日次レポート',
  'DDAMOP_01530｜日本郵政（株）_JPCAST_GDNレスポンシブ_240723_日次レポート',
  'DDAMOP_01343｜ＫＤＤＩ（株）_auでんき_進捗管理表更新_日次レポート',
];

const weeklyReports = [
  'DDAMOP_00090｜日本マクドナルド（株）_MDS_週次レポート',
  'DDAMOP_01529｜ユニ・チャーム（株）_マミーポコ昼用ドラえもんIG_11/14~12/22_週次レポート',
  'DDAMOP_01494｜中部電力ミライズ（株）_機器販売施策_検索クエリレポート1110_週次レポート',
];

const monthlyReports = [
  'DDAMOP_00091｜日本マクドナルド（株）_MDS_月次レポート',
];

const ReportList = ({ title, reports }: { title: string, reports: string[] }) => (
  <div className="mb-12">
    <h3 className="text-2xl font-semibold mb-6 flex items-center">
      <FileText className="w-6 h-6 mr-3 text-accent" />
      {title} <span className="ml-3 text-sm font-normal text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{reports.length}</span>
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
          <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors font-mono break-all">
            {report}
          </span>
        </motion.div>
      ))}
    </div>
  </div>
);

const AutomatedReports = () => {
  const totalReports = dailyReports.length + weeklyReports.length + monthlyReports.length;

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
          <p className="text-muted-foreground mb-8">Real-time tracking of daily, weekly, and monthly automated workflows</p>
          
          <div className="inline-flex items-center justify-center p-6 bg-background rounded-2xl border border-border shadow-lg">
            <div className="flex flex-col items-center px-8 border-r border-border last:border-0">
              <span className="text-4xl font-bold text-primary">{totalReports}</span>
              <span className="text-sm text-muted-foreground mt-1">Total Reports</span>
            </div>
            <div className="flex flex-col items-center px-8 border-r border-border last:border-0">
              <span className="text-4xl font-bold text-secondary">{dailyReports.length}</span>
              <span className="text-sm text-muted-foreground mt-1">Daily</span>
            </div>
            <div className="flex flex-col items-center px-8">
              <span className="text-4xl font-bold text-accent">{weeklyReports.length + monthlyReports.length}</span>
              <span className="text-sm text-muted-foreground mt-1">Weekly/Monthly</span>
            </div>
          </div>
        </motion.div>
        
        <ReportList title="Daily Reports" reports={dailyReports} />
        <ReportList title="Weekly Reports" reports={weeklyReports} />
        <ReportList title="Monthly Reports" reports={monthlyReports} />
      </div>
    </section>
  );
};

export default AutomatedReports;
