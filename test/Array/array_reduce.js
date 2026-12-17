//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Copyright (c) ChakraCore Project Contributors. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

WScript.LoadScriptFile("..\\UnitTestFramework\\UnitTestFramework.js");

const tests = [
    {
        name : "empty array with explicit undefined initial value",
        body : function ()
        {
            // An explicitly passed undefined is a present initial value,
            // so reducing an empty array returns it instead of throwing.
            assert.areEqual(undefined, [].reduce(function (a, b) { return a + b; }, undefined));
            assert.areEqual(undefined, Array.prototype.reduce.call([], function (a, b) { return a + b; }, undefined));
            assert.areEqual(undefined, Array.prototype.reduce.call({length: 0}, function (a, b) { return a + b; }, undefined));
        }
    },
    {
        name : "empty array without initial value still throws",
        body : function ()
        {
            assert.throws(function () { [].reduce(function (a, b) { return a + b; }); }, TypeError);
            assert.throws(function () { [,,].reduce(function (a, b) { return a + b; }); }, TypeError);
        }
    },
    {
        name : "initial value handling unchanged for non-empty arrays",
        body : function ()
        {
            assert.areEqual(6, [1, 2, 3].reduce(function (a, b) { return a + b; }));
            assert.areEqual(16, [1, 2, 3].reduce(function (a, b) { return a + b; }, 10));
            assert.areEqual("undefined12", [1, 2].reduce(function (a, b) { return "" + a + b; }, undefined));
        }
    }
];

testRunner.runTests(tests, { verbose: WScript.Arguments[0] != "summary" });
