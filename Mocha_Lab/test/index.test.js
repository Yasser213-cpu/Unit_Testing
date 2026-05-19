const chai = require('chai');
const expect = chai.expect;
const assert = chai.assert;
const should = require('chai').Should();
const { capitalizeText, createArray } = require('../index.js')

// describe('capitalize test fun', () => {
//     it('function takes a string returns a string', () => 
//         capitalizeText('string').should.be.a('string'))
//     it('function takes a string and return it after capitalize it', () =>
//         expect(capitalizeText("iti")).to.equal('ITI'))
//     it("function takes number it will throw type error says parameter should be string", () => 
//         assert.throws(() => 
//             capitalizeText(12), TypeError,"parameter should be string"
//         )
        
        
//     )
//     it("if the input iti , the returned value will not equal to hello", () => {
//         capitalizeText('iti').should.not.equal("hello")
//     })
    
// })


// 2
describe('createArray function', () => {
    let test_number = 1
    beforeEach(() => {
        test_number++;
    });
    it('test that the return value of type array', () =>
        expect(createArray(test_number)).to.be.an('array')
    )
    it("test if we pass 3 it will return array of length 3 and test it's include 1", () => {
        const result = createArray(3)
        assert.lengthOf(result, 3)
        assert.include(result,1)
    }

    )

})

