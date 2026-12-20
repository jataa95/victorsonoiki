import { Page } from "@/components/Page";
import { Cover } from "@/components/Cover";
import { Foreword } from "@/components/Foreword";
import { Plates } from "@/components/Plates";
import { Making } from "@/components/Making";
import { Table } from "@/components/Table";
import { IndexTable } from "@/components/IndexTable";
import { StudioTeaser } from "@/components/StudioTeaser";

export default function Home() {
  return (
    <Page>
      <Cover />
      <Foreword />
      <Plates />
      <Making />
      <Table />
      <IndexTable />
      <StudioTeaser />
    </Page>
  );
}
