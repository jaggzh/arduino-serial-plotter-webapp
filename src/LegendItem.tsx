import { ChartDataset } from "chart.js";
import React, { CSSProperties } from "react";
import { ChartJSOrUndefined } from "react-chartjs-2/dist/types";

import checkmark from "./images/checkmark.svg";

export function LegendItem({
  dataset,
  chartRef,
  isHidden,
  toggleDatasetVisibility,
}: {
  dataset: ChartDataset<"line">;
  chartRef: ChartJSOrUndefined<"line">;
  isHidden: boolean;
  toggleDatasetVisibility: (datasetName: string) => void;
}): React.ReactElement {
  if (!dataset) {
    return <></>;
  }

  const visible = !isHidden;

  const bgColor = visible ? dataset.borderColor!.toString() : "";
  const style: CSSProperties = {
    backgroundColor: bgColor,
    borderColor: dataset.borderColor!.toString(),
  };

  return (
    <label
      onClick={() => {
        toggleDatasetVisibility(dataset.label!);
      }}
    >
      <span style={style} className="checkbox">
        {visible && <img src={checkmark} alt="" />}
      </span>
      {dataset?.label}
    </label>
  );
}
