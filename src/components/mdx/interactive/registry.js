import React from "react"
import { BioreactorRequirements } from "../../bioreactorRequirements/BioreactorRequirements.js"
import { GrowthCurveSimulator } from "./GrowthCurveSimulator.js"
import { HardwareJournal } from "../../hardwareJournal/HardwareJournal.js"
import { HardwareNotebookSandbox } from "../../hardwareNotebook/HardwareNotebookSandbox.js"
import { ContributionTimeline } from "../../contributionCalendar/ContributionTimeline.js"

const EmbeddedContributionTimeline = (props) => (
  <ContributionTimeline {...props} embedded />
)

/**
 * Approved interactive "gizmos" subteams can embed in wiki pages.
 *
 * To add a new gizmo:
 *   1. Build an SSR-safe React component in this folder (state + SVG/canvas is
 *      fine; guard any window/document access).
 *   2. Register it here under a stable key.
 *
 * Nothing else changes — the MDX wiring stays the same.
 */
export const interactiveRegistry = {
  growthCurve: GrowthCurveSimulator,
  hardwareNotebook: HardwareNotebookSandbox,
  hardwareJournal: HardwareJournal,
  contributionTimeline: EmbeddedContributionTimeline,
  bioreactorRequirements: BioreactorRequirements,
}

export const interactiveKeys = Object.keys(interactiveRegistry)
