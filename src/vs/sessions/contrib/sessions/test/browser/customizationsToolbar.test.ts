/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import assert from 'assert';
import { ensureNoDisposablesAreLeakedInTestSuite } from '../../../../../base/test/common/utils.js';
import { getLiteLLMUsagePresentation } from '../../browser/customizationsToolbar.contribution.js';

suite('Customizations toolbar', () => {
	ensureNoDisposablesAreLeakedInTestSuite();

	test('maps LiteLLM status payloads to sidebar presentations', () => {
		const presentations = [
			getLiteLLMUsagePresentation({ text: '$25.00 / $100.00 (25%)', level: 'success', source: 'codex' }),
			getLiteLLMUsagePresentation({ text: '$75.00 / $100.00 (75%)', level: 'warning', description: 'Approaching the configured budget.' }),
			getLiteLLMUsagePresentation({ text: 'LiteLLM budget unavailable', level: 'error' }),
			getLiteLLMUsagePresentation({ text: '$10.00 spent', level: 'none' }),
			getLiteLLMUsagePresentation(undefined),
		].map(presentation => ({
			label: presentation.label,
			icon: presentation.icon.id,
			tooltip: presentation.tooltip,
		}));

		assert.deepStrictEqual(presentations, [
			{
				label: 'LiteLLM: $25.00 / $100.00 (25%)',
				icon: 'pass-filled',
				tooltip: 'LiteLLM usage from codex. Select to refresh.',
			},
			{
				label: 'LiteLLM: $75.00 / $100.00 (75%)',
				icon: 'warning',
				tooltip: 'Approaching the configured budget. Select to refresh.',
			},
			{
				label: 'LiteLLM budget unavailable',
				icon: 'error',
				tooltip: 'LiteLLM usage. Select to refresh.',
			},
			{
				label: 'LiteLLM: $10.00 spent',
				icon: 'pie-chart',
				tooltip: 'LiteLLM usage. Select to refresh.',
			},
			{
				label: 'LiteLLM usage unavailable',
				icon: 'error',
				tooltip: 'Install or enable LiteLLM Usage Tracker for Agents, then select to retry.',
			},
		]);
	});
});
