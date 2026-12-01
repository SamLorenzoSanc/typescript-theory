import 'mocha';
import { expect } from 'chai';
import { add } from '../src/basicFunctions';

describe('add function tests', () => {
    it('add(1,8) return value 9', () => {
        expect(add(1,8)).to.be.equal(9);
    });
    it('add(-1, 8) returns value 7', () => {
        expect(add(-1, 8)).to.be.equal(7);
    });
    it('add(1.7, 3.5) returns value 5.2', () => {
        expect(add(1.7, 3.5)).to.be.equal(5.2);
    });
    it('add(3, 5) returns value 8', () => {
        expect(add(3, 5)).to.be.equal(8);
    })
})