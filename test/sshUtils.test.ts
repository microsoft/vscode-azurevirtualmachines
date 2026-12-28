/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as assert from 'assert';
import { validateSshConfigValue } from '../src/utils/sshUtils';

suite('SSH config values', () => {
    test('rejects quotes and line breaks', () => {
        for (const value of ['path"with-quote', 'path\nwith-line-feed', 'path\rwith-carriage-return']) {
            assert.throws(() => validateSshConfigValue(value, 'IdentityFile'), /cannot contain double quotes or line breaks/);
        }
    });

    test('allows spaces in values', () => {
        assert.doesNotThrow(() => validateSshConfigValue('/home/user/my ssh key', 'IdentityFile'));
    });
});
