import {incrementId} from "./detector-utils";

describe('test incrementId()', () => {

  it('should add 002 when only 001', () => {
    const data = [{id: '001'}];
    const res = incrementId(data);
    expect(res).toBe('002');
  });

  it('should add 001 when only 002', () => {
    const data = [{id: '002'}];
    const res = incrementId(data);
    expect(res).toBe('001');
  });

  it('should add 001 when is empty', () => {
    const data = [];
    const res = incrementId(data);
    expect(res).toBe('001');
  });

  it('should add 001 when is empty', () => {
    const data = null;
    const res = incrementId(data);
    expect(res).toBe('001');
  });

  it('should add 001 when has spaces', () => {
    const data = [{id: '003'}, {id: '005'}];
    const res = incrementId(data);
    expect(res).toBe('001');
  });

});
