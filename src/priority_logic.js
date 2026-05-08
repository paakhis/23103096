
import logger from './logger.js'; 

const PRIORITY_WEIGHTS = {
"Placement": 3,
"Result": 2,
"Event": 1
};

function compareNotifications(a, b) {
const weightA = PRIORITY_WEIGHTS[a.Type] || 0;
const weightB = PRIORITY_WEIGHTS[b.Type] || 0;

if (weightA !== weightB) {
return weightA - weightB;
}
return new Date(a.Timestamp) - new Date(b.Timestamp);
}

class TopKNotifications {
constructor(k = 10) {
this.k = k;
this.heap = []; 
logger.info(`Initialized TopKNotifications with k=${k}`);
}

insert(notification) {
if (this.heap.length < this.k) {
this.heap.push(notification);
this._bubbleUp(this.heap.length - 1);
logger.debug(`Inserted notification ${notification.ID} into heap (Heap not full)`);
} else if (compareNotifications(notification, this.heap[0]) > 0) {
logger.debug(`Replacing notification ${this.heap[0].ID} with ${notification.ID}`);
this.heap[0] = notification;
this._sinkDown(0);
}
}

getTopNotifications() {
return [...this.heap].sort((a, b) => compareNotifications(b, a));
}

_bubbleUp(index) {
while (index > 0) {
let parentIndex = Math.floor((index - 1) / 2);
if (compareNotifications(this.heap[index], this.heap[parentIndex]) < 0) {
[this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
index = parentIndex;
} else {
break;
}
}
}

_sinkDown(index) {
let length = this.heap.length;
while (true) {
let leftChildIdx = 2 * index + 1;
let rightChildIdx = 2 * index + 2;
let smallest = index;

if (leftChildIdx < length && compareNotifications(this.heap[leftChildIdx], this.heap[smallest]) < 0) {
smallest = leftChildIdx;
}
if (rightChildIdx < length && compareNotifications(this.heap[rightChildIdx], this.heap[smallest]) < 0) {
smallest = rightChildIdx;
}

if (smallest !== index) {
[this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
index = smallest;
} else {
break;
}
}
}
}

export default TopKNotifications;

