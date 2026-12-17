//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Copyright (c) ChakraCore Project Contributors. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

WScript.LoadScriptFile("..\\UnitTestFramework\\UnitTestFramework.js");

const tests = [
    {
        name : "missing argument queries the undefined property",
        body : function ()
        {
            assert.areEqual(true, ({undefined: 1}).propertyIsEnumerable());
            assert.areEqual(true, Object.prototype.propertyIsEnumerable.call({undefined: 1}));
            assert.areEqual(false, ({a: 1}).propertyIsEnumerable());
            assert.areEqual(false, ({}).propertyIsEnumerable());
        }
    },
    {
        name : "missing argument respects enumerability",
        body : function ()
        {
            const o = {};
            Object.defineProperty(o, "undefined", {value: 1, enumerable: false});
            assert.areEqual(false, o.propertyIsEnumerable());
            assert.areEqual(false, o.propertyIsEnumerable("undefined"));

            const inherited = Object.create({undefined: 1});
            assert.areEqual(false, inherited.propertyIsEnumerable());
        }
    },
    {
        name : "explicit argument unchanged",
        body : function ()
        {
            assert.areEqual(true, ({a: 1}).propertyIsEnumerable("a"));
            assert.areEqual(true, ({undefined: 1}).propertyIsEnumerable(undefined));
            assert.areEqual(false, ({a: 1}).propertyIsEnumerable("b"));
        }
    }
];

testRunner.runTests(tests, { verbose: WScript.Arguments[0] != "summary" });
