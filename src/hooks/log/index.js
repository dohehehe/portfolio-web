"use client";

import { createCrudClient } from "@/lib/hooks/createCrudClient";
import { createCrudHooks } from "@/lib/hooks/createCrudHooks";

const hooks = createCrudHooks(createCrudClient("log"));

export const useLogs = hooks.useList;
export const useLog = hooks.useItem;
export const useCreateLog = hooks.useCreate;
export const useUpdateLog = hooks.useUpdate;
export const useDeleteLog = hooks.useDelete;
